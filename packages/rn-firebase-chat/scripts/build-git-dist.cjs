#!/usr/bin/env node
/**
 * Assembles an installable copy of rn-firebase-chat in <outDir>, for apps that
 * install the library from a git branch with yarn v1 (it cannot install one
 * package out of this pnpm monorepo, nor resolve `workspace:*`).
 *
 * The copy has prebuilt lib/ folders, no build scripts, and the workspace
 * packages it bundles placed under node_modules/@saigontechnology.
 *
 * Usage (from the repo root, after `pnpm install`):
 *   PATH="$PWD/node_modules/.bin:$PATH" node packages/rn-firebase-chat/scripts/build-git-dist.cjs <outDir>
 *
 * Then commit <outDir> to a dist branch and point the app at it:
 *   "rn-firebase-chat": "git+https://github.com/saigontechnology/rn-firebase-chat.git#<dist-branch>"
 */
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const outDir = process.argv[2];
if (!outDir) {
  console.error('Usage: build-git-dist.cjs <outDir>');
  process.exit(1);
}

const repoRoot = path.resolve(__dirname, '../../..');
const pkgDir = path.join(repoRoot, 'packages/rn-firebase-chat');
const out = path.resolve(outDir);
const run = (cmd, cwd) => execSync(cmd, { cwd, stdio: 'inherit' });
const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const writeJson = (file, data) =>
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
const copy = (from, to) => fs.cpSync(from, to, { recursive: true });

// 1. Build the bundled workspace packages, then this package.
run('turbo run build --filter=rn-firebase-chat^...', repoRoot);
fs.rmSync(path.join(pkgDir, 'lib'), { recursive: true, force: true });
run('bob build --target commonjs', pkgDir);
run('bob build --target module', pkgDir);
// bob's typescript target ignores tsconfig.build.json `paths` and nests the
// output under lib/typescript/<pkg>/src; build:types writes lib/typescript/index.d.ts.
// It exits non-zero on type errors inside node_modules (gifted-chat ships its
// .tsx sources) but still emits, so check the output instead of the exit code.
try {
  run('pnpm build:types', pkgDir);
} catch {
  // checked below
}
if (!fs.existsSync(path.join(pkgDir, 'lib/typescript/index.d.ts'))) {
  throw new Error('build:types did not write lib/typescript/index.d.ts');
}
run('pnpm clean:maps', pkgDir);
fs.rmSync(path.join(pkgDir, 'lib/.tsbuildinfo'), { force: true });

// 2. Lay out the package.
const pkg = readJson(path.join(pkgDir, 'package.json'));
const workspaceDeps = Object.keys(pkg.dependencies || {}).filter((name) =>
  String(pkg.dependencies[name]).startsWith('workspace:')
);

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const entry of ['lib', 'README.md', 'LICENSE']) {
  const from = path.join(pkgDir, entry);
  if (fs.existsSync(from)) copy(from, path.join(out, entry));
}

// Runtime deps of the bundled packages, hoisted so yarn installs them.
const runtimeDeps = {};
const workspaceDirs = {
  '@saigontechnology/firebase-chat-shared': 'packages/shared',
  '@saigontechnology/chat-storage-providers': 'packages/storage-providers',
};
for (const name of workspaceDeps) {
  const srcDir = path.join(repoRoot, workspaceDirs[name]);
  const destDir = path.join(out, 'node_modules', name);
  const wsPkg = readJson(path.join(srcDir, 'package.json'));
  for (const entry of wsPkg.files || ['lib']) {
    const from = path.join(srcDir, entry);
    if (fs.existsSync(from)) copy(from, path.join(destDir, entry));
  }
  for (const [dep, range] of Object.entries(wsPkg.dependencies || {})) {
    if (!String(range).startsWith('workspace:')) runtimeDeps[dep] = range;
  }
  writeJson(path.join(destDir, 'package.json'), {
    name: wsPkg.name,
    version: wsPkg.version,
    license: wsPkg.license,
    main: wsPkg.main,
    module: wsPkg.module,
    types: wsPkg.types,
    exports: wsPkg.exports,
    peerDependencies: wsPkg.peerDependencies,
    peerDependenciesMeta: wsPkg.peerDependenciesMeta,
  });
}

// Source maps point at monorepo paths that do not exist in the copy.
const removeMaps = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) removeMaps(full);
    else if (entry.name.endsWith('.map')) fs.rmSync(full);
  }
};
removeMaps(out);

const distPkg = {};
for (const key of [
  'name',
  'version',
  'description',
  'main',
  'module',
  'types',
  'exports',
  'repository',
  'author',
  'license',
  'peerDependencies',
  'peerDependenciesMeta',
]) {
  if (pkg[key] !== undefined) distPkg[key] = pkg[key];
}
distPkg.dependencies = runtimeDeps;
distPkg.bundledDependencies = workspaceDeps;
writeJson(path.join(out, 'package.json'), distPkg);

console.log(`rn-firebase-chat ${pkg.version} written to ${out}`);
