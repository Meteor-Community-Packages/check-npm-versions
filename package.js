/* global Package:readonly, Npm:readonly  */
Package.describe({
  name: 'tmeasday:check-npm-versions',
  version: '3.0.0',
  summary: 'Check that required npm packages are installed at the app level',
  git: 'https://github.com/tmeasday/check-npm-versions.git',
  documentation: 'README.md',
});

Npm.depends({ semver: '7.6.3' });

Package.onUse(function (api) {
  api.versionsFrom('3.6');
  api.use('typescript');
  api.types('check-npm-versions.ts');
  api.mainModule('check-npm-versions.ts');
});
