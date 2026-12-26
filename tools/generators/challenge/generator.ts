import {
  formatFiles,
  generateFiles,
  joinPathFragments,
  names,
  Tree,
} from '@nx/devkit';
import { applicationGenerator } from '@nx/node';
import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

interface ChallengeOptions {
  year?: number;
  day?: number;
}

async function ask(label: string, defaultValue: string): Promise<string> {
  const prompt = createInterface({ input: stdin, output: stdout });
  try {
    return (await prompt.question(`${label} [${defaultValue}]: `)).trim() || defaultValue;
  } finally {
    prompt.close();
  }
}

export default async function challengeGenerator(
  tree: Tree,
  options: ChallengeOptions
): Promise<void> {
  const yearValue = options.year ?? Number(await ask('Jahr', String(new Date().getFullYear())));
  const dayValue = options.day ?? Number(await ask('Tag (1-25)', String(new Date().getDate())));

  if (!Number.isInteger(yearValue) || yearValue < 2015 || yearValue > 9999) {
    throw new Error('Jahr muss eine ganze Zahl ab 2015 sein.');
  }
  if (!Number.isInteger(dayValue) || dayValue < 1 || dayValue > 25) {
    throw new Error('Tag muss eine ganze Zahl zwischen 1 und 25 sein.');
  }

  const year = String(yearValue);
  const day = String(dayValue).padStart(2, '0');
  const name = `day${day}`;
  const projectName = `${year}-${name}`;
  const directory = `challenges/${year}/${name}`;

  if (tree.exists(joinPathFragments(directory, 'package.json'))) {
    throw new Error(`Challenge ${year}/${name} existiert bereits.`);
  }

  await applicationGenerator(tree, {
    name,
    // Nx 24's as-provided project layout treats `directory` as the full
    // project root, so include the challenge folder here.
    directory: `challenges/${year}/${name}`,
    tags: `year:${year},challenge`,
    // Let this workspace keep its existing ESLint setup. The @nx/node
    // generator's ESLint setup migrates every existing project config.
    linter: 'none',
    unitTestRunner: 'jest',
    e2eTestRunner: 'none',
    skipFormat: true,
  } as Parameters<typeof applicationGenerator>[1]);

  const projectRoot = directory;
  const projectJsonPath = joinPathFragments(projectRoot, 'project.json');
  const projectJson = tree.read(projectJsonPath, 'utf-8');
  if (!projectJson) {
    throw new Error(`@nx/node hat ${projectJsonPath} nicht angelegt.`);
  }
  const projectConfiguration = JSON.parse(projectJson) as {
    name?: string;
    targets?: Record<string, unknown>;
  };
  projectConfiguration.name = projectName;
  projectConfiguration.targets ??= {};
  projectConfiguration.targets.build = {
    executor: '@nx/esbuild:esbuild',
    outputs: ['{options.outputPath}'],
    defaultConfiguration: 'production',
    options: {
      platform: 'node',
      outputPath: `${projectRoot}/dist`,
      format: ['cjs'],
      bundle: false,
      main: `${projectRoot}/src/main.ts`,
      tsConfig: `${projectRoot}/tsconfig.app.json`,
      assets: [
        {
          input: `${projectRoot}/src/assets`,
          glob: '**/*',
          output: `${projectRoot}/src/assets`,
        },
      ],
      esbuildOptions: {
        sourcemap: true,
        outExtension: { '.js': '.js' },
      },
    },
    configurations: {
      development: {},
      production: {
        esbuildOptions: {
          sourcemap: false,
          outExtension: { '.js': '.js' },
        },
      },
    },
  };
  projectConfiguration.targets.serve = {
    continuous: true,
    executor: '@nx/js:node',
    defaultConfiguration: 'development',
    dependsOn: ['build'],
    options: {
      buildTarget: `${projectName}:build`,
      runBuildTargetDependencies: false,
    },
    configurations: {
      development: { buildTarget: `${projectName}:build:development` },
      production: { buildTarget: `${projectName}:build:production` },
    },
  };
  tree.write(projectJsonPath, `${JSON.stringify(projectConfiguration, null, 2)}\n`);

  const packageJsonPath = joinPathFragments(projectRoot, 'package.json');
  const packageJson = tree.read(packageJsonPath, 'utf-8');
  if (!packageJson) {
    throw new Error(`@nx/node hat ${packageJsonPath} nicht angelegt.`);
  }
  const packageConfiguration = JSON.parse(packageJson) as { name?: string };
  packageConfiguration.name = `@advent-of-code-${year}/${name}`;
  tree.write(packageJsonPath, `${JSON.stringify(packageConfiguration, null, 2)}\n`);

  generateFiles(tree, joinPathFragments(__dirname, 'files'), projectRoot, {
    ...names(name),
    year,
    day,
    projectName,
    projectRoot,
    tmpl: '',
  });
  await formatFiles(tree);
}
