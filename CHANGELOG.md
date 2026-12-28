# Changelog

## [0.5.0](https://github.com/thekhegay/ngtrue/compare/v0.4.0...v0.5.0) (2026-12-28)

### Bug Fixes

* judge refused imports, stars and re-exports more exactly ([aa78bd0](https://github.com/thekhegay/ngtrue/commit/aa78bd0e559ca55fe9fcf9322b9245a5a2028078))
* **node:** accept a types package for type-only imports ([322625b](https://github.com/thekhegay/ngtrue/commit/322625b0d8d96cbe6b401e556f74d02be7370c47))
* **node:** allow an indexed typeof that comes out as literals ([4de08ee](https://github.com/thekhegay/ngtrue/commit/4de08ee5aeca8df6d6c6d4c845f9536862ac4021))
* **node:** expand every star of an exports target with the same text ([e79f78b](https://github.com/thekhegay/ngtrue/commit/e79f78bf67bf47669321b87a95e7a1dc2f7f225e))
* **node:** follow extends to the exclude a build tsconfig inherits ([1d1e221](https://github.com/thekhegay/ngtrue/commit/1d1e22145462acf2e3e1cb4736de773857783f8a))
* **node:** keep the tools/index.js fallback past the devkit 22.3 exports ([5379a9a](https://github.com/thekhegay/ngtrue/commit/5379a9a594829b8572f2f917d96d99bb18f5f7ec))
* **node:** name the unresolved factory and the package a gap comes from ([7257336](https://github.com/thekhegay/ngtrue/commit/725733667356531b361d3c3457b7a45748864c59))
* **node:** read secondary entry points for undeclared imports ([c1bbb19](https://github.com/thekhegay/ngtrue/commit/c1bbb19692dccadb1eedfcf23a687d436e34cc92))
* **node:** report a package's own import that node refuses as a finding ([7982540](https://github.com/thekhegay/ngtrue/commit/798254010dd4da52fca1fd7836c2edded34de07c))
* **node:** skip names re-exported from a dependency that is not installed ([3768b95](https://github.com/thekhegay/ngtrue/commit/3768b958d3635853c664b21791f311796ca63024))
* **testing:** do not count a provider token as a second model ([140cf2b](https://github.com/thekhegay/ngtrue/commit/140cf2b887ed6c95d9c5014d49c099d96d128cd5))
* **testing:** explain a control that throws on the default probe value ([014a8c3](https://github.com/thekhegay/ngtrue/commit/014a8c35bf538ef39ff49dfab318173206210e5d))
* **testing:** try focus and blur for a touch output that cannot be emitted ([e88a846](https://github.com/thekhegay/ngtrue/commit/e88a846f1e1967c4f7ffa16bd2b3d3b355219042))

## [0.4.0](https://github.com/thekhegay/ngtrue/compare/v0.3.1...v0.4.0) (2026-11-20)

### Features

* **node:** unexportedTypes reads host directives per subpath ([6d8f216](https://github.com/thekhegay/ngtrue/commit/6d8f216eab2ddb238e2798e68d3526b33b6d2d25))
* **node:** unresolvableTypes resolves imports of other packages against their exports ([941c80a](https://github.com/thekhegay/ngtrue/commit/941c80aa7e3744d0a481cf5a1d26382ad93d29b9))

### Bug Fixes

* **node:** angularPeerFloorsTooLow says what it read when the Angular peer is not direct ([40b6ca2](https://github.com/thekhegay/ngtrue/commit/40b6ca284ba9b5813b42cd1403f90503c3ee6fad))
* **node:** globalAttributeInputs says a package has no Angular declarations instead of blaming full mode ([1825f5b](https://github.com/thekhegay/ngtrue/commit/1825f5b94bdac6ebdafeb028170dd34f26ab31ef))
* **node:** no dash in the unresolvableTypes import finding ([721937b](https://github.com/thekhegay/ngtrue/commit/721937b1ba7f5c5e8b8623eb6073a37ba08a98ed))
* **node:** unresolvableTypes names the target a subpath offers ([1b4f9a9](https://github.com/thekhegay/ngtrue/commit/1b4f9a94fe6f4fcc786e1d441384a969abfe3561))

## [0.3.1](https://github.com/thekhegay/ngtrue/compare/v0.3.0...v0.3.1) (2026-11-19)

### Bug Fixes

* **node:** load devkit 22.3 and read npm 12 pack output ([3916709](https://github.com/thekhegay/ngtrue/commit/3916709399009e6274ed0b23a2f7766b47be9404))
* **node:** name the devkit load failure without a dash ([062d26f](https://github.com/thekhegay/ngtrue/commit/062d26f63a964a6dac4cadf42fed9f66fb468839))

## [0.3.0](https://github.com/thekhegay/ngtrue/compare/v0.2.0...v0.3.0) (2026-10-23)

### ⚠ BREAKING CHANGES

* assertSignalFormsControl requires a form-side write to leave the field pristine

### Features

* assertSignalFormsControl requires a form-side write to leave the field pristine ([d94e37e](https://github.com/thekhegay/ngtrue/commit/d94e37e6340569a90655443807623b870b01fb9a))
* **node:** add an ignore list to unresolvableTypes ([b00e3c6](https://github.com/thekhegay/ngtrue/commit/b00e3c6fab20622dc47af4df4d69e31a82a97eda))
* **node:** read base classes and host directives from installed dependencies ([978da0d](https://github.com/thekhegay/ngtrue/commit/978da0dd69a4a498779287994520f478091dee47))
* **node:** report entry points a test runner or a server cannot import ([72e4e1b](https://github.com/thekhegay/ngtrue/commit/72e4e1b75e44a121bf6c2078145b1e0bc935b97f))
* **testing:** report subscriptions to zone events a zoneless app never emits ([71a8411](https://github.com/thekhegay/ngtrue/commit/71a841149bd5cf7f3fc6df143e4b8c1f293e1bed))

### Bug Fixes

* **node:** follow bases through the standard decorator wrapper and stop blaming full mode ([8b83c03](https://github.com/thekhegay/ngtrue/commit/8b83c039b5654f88d96776398814e283941642c8))
* **node:** skip the same stylesheet conditions in unresolvableTypes as in unexportedTypes ([fd3a901](https://github.com/thekhegay/ngtrue/commit/fd3a901c8fafca6556bee712f1a8d59509113d1a))

## [0.2.0](https://github.com/thekhegay/ngtrue/compare/v0.1.1...v0.2.0) (2026-10-12)

### ⚠ BREAKING CHANGES

* assertSignalFormsControl requires focus to reach the control

### Features

* assertSignalFormsControl requires focus to reach the control ([f6e1448](https://github.com/thekhegay/ngtrue/commit/f6e144826c56f69b64a36864ee299cf7451e2ff7))
* **node:** add unexportedTypes for public types no subpath exports ([91530b0](https://github.com/thekhegay/ngtrue/commit/91530b0aec0efce663595bd168be41ee27d852b7))
* **node:** check the angular peer floor against partial declarations ([6585617](https://github.com/thekhegay/ngtrue/commit/658561722caef79c44115e0395454a2efd8cd998))
* **node:** report inputs whose static attribute also lands on the host ([c30e5b4](https://github.com/thekhegay/ngtrue/commit/c30e5b4907b1466a10fd162c9dff59757536f28d))
* **node:** report schematics and migrations the cli cannot load ([ade6990](https://github.com/thekhegay/ngtrue/commit/ade6990283d8fa3fd249eef360582fe4ca78fd74))

### Bug Fixes

* **node:** stop reading text as imports and probing stylesheet-only subpaths ([4e11314](https://github.com/thekhegay/ngtrue/commit/4e11314c0439c6cc5b7ae4db7cf0f56a6eaf7451))
* **testing:** resolve the control through host directives the way angular does ([3acedcd](https://github.com/thekhegay/ngtrue/commit/3acedcd7d845223f41fb306a2eb398f5ee8e67d2))

## [0.1.1](https://github.com/thekhegay/ngtrue/compare/v0.1.0...v0.1.1) (2026-09-23)

## 0.1.0 (2026-09-23)

### Features

* conformance and packaging checks for angular libraries ([9595d1d](https://github.com/thekhegay/ngtrue/commit/9595d1d9a1c88cae0286040e689cd9868f4dcb90))
