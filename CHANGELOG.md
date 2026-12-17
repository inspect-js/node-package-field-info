# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/)
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [v1.1.0](https://github.com/inspect-js/node-package-field-info/compare/v1.0.0...v1.1.0) - 2026-12-16

### Commits

- [New] add `makeGetFlagsForRange` and `makeGetConditionsForRange` [`e7dc461`](https://github.com/inspect-js/node-package-field-info/commit/e7dc46197377642c8ce79ee33ca654533b75fd09)
- [Fix] `makeGetConditionsForCategory`: return a new array each time [`a4b3519`](https://github.com/inspect-js/node-package-field-info/commit/a4b35193eea2827a269b6d30c95ea986d063af64)
- [Types] use `typeof import()` for JSDoc module types, for TypeScript 7 [`f5cfe94`](https://github.com/inspect-js/node-package-field-info/commit/f5cfe9482009e8e23965dcb04272045041e53095)
- [Dev Deps] update `@arethetypeswrong/cli`, `@ljharb/eslint-config`, `@types/node`, `auto-changelog`, `eslint`, `npmignore`, `object-inspect`, `safe-publish-latest`, `tape` [`e5beb1c`](https://github.com/inspect-js/node-package-field-info/commit/e5beb1ca902f9c413fe17f601225088fe2cff0a6)
- [actions] update workflows [`3c1f819`](https://github.com/inspect-js/node-package-field-info/commit/3c1f8197ef5b30d759f00df7990c42c0ebcc801e)
- [Deps] update `semver` [`4797251`](https://github.com/inspect-js/node-package-field-info/commit/4797251135d0d2743e78807198cf94f95b5b5d18)

## v1.0.0 - 2026-06-22

### Commits

- Initial implementation, extracted from `node-exports-info`/`node-imports-info` [`a82bf74`](https://github.com/inspect-js/node-package-field-info/commit/a82bf7490b293675020556216ed44026c6124432)
- Initial commit [`c234875`](https://github.com/inspect-js/node-package-field-info/commit/c2348759b8516b26441ca196f6461a677baf1fd6)
- [meta] avoid npm ls failures on older node [`b597104`](https://github.com/inspect-js/node-package-field-info/commit/b5971043677a6771e467970966fecc35b5974877)
- [meta] forward the npm command to `dt-clean --auto` so `npx` keeps the `npm ci` no-op [`a94b99f`](https://github.com/inspect-js/node-package-field-info/commit/a94b99f1c68b65ae6367658602ed7c06b743e690)
