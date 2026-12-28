[ngtrue](../../index.md) / [node](../index.md) / PeerDependencyMismatchesOptions

# Interface: PeerDependencyMismatchesOptions

Defined in: [src/node/peer-dependency-mismatches.ts:10](https://github.com/thekhegay/ngtrue/blob/main/src/node/peer-dependency-mismatches.ts#L10)

## Since

0.1.0

## Properties

### packageDir

> `readonly` **packageDir**: `string`

Defined in: [src/node/peer-dependency-mismatches.ts:12](https://github.com/thekhegay/ngtrue/blob/main/src/node/peer-dependency-mismatches.ts#L12)

The directory holding the `package.json` to check.

***

### sourceDir?

> `readonly` `optional` **sourceDir?**: `string`

Defined in: [src/node/peer-dependency-mismatches.ts:23](https://github.com/thekhegay/ngtrue/blob/main/src/node/peer-dependency-mismatches.ts#L23)

The directory holding the sources that SHIP, relative to `packageDir` or
absolute. Given, it is the only directory read.

Without it, `src` is read and, for every secondary entry point, the folder
its entry file is in. A secondary entry point is a subfolder of
`packageDir` with an `ng-package.json`, or a `package.json` with an
`ngPackage` key, which is how ng-packagr finds one. `node_modules`, `dist`,
`coverage` and dot folders are not searched.

***

### tsconfig?

> `readonly` `optional` **tsconfig?**: `string`

Defined in: [src/node/peer-dependency-mismatches.ts:35](https://github.com/thekhegay/ngtrue/blob/main/src/node/peer-dependency-mismatches.ts#L35)

A build tsconfig whose `exclude` says which files do not ship.

Prefer this to restating the list in [exclude](#exclude). The compiler already
knows what is left out of the package, and a second copy means two lists
that agree until someone adds a third kind of test file to one of them.

`extends` is followed, a path or a package, until a file declares
`exclude`, as TypeScript does: the nearest one wins, and its patterns are
relative to the file that declares them.

***

### exclude?

> `readonly` `optional` **exclude?**: readonly `string`[]

Defined in: [src/node/peer-dependency-mismatches.ts:57](https://github.com/thekhegay/ngtrue/blob/main/src/node/peer-dependency-mismatches.ts#L57)

Patterns for files to leave out, relative to `packageDir`. `*` matches
within a path segment, `**` across segments, and a pattern that names a
directory leaves out everything under it — the reading TypeScript gives
its own `exclude`.

**With `tsconfig`, these are added to its list**, and that is what they are
for there: a subtree that ships and runs inside somebody else's program.
Schematics are the case that needed it. The Angular CLI runs them and
brings `@angular-devkit/schematics` and `@schematics/angular` itself, so a
library imports both from `schematics/` and declares neither — on ngwr
those were two of this check's eleven findings, and its own spec had
skipped the directory for exactly that reason (`SKIP = ['schematics',
'mcp']`, ngwr faf216cd). The build tsconfig cannot say so, because the
files are not left out of the package; they are left out of this question.
`exclude: ['schematics']` beside `tsconfig` says it.

**Without `tsconfig`, they replace the default list** — specs, tests,
declaration files and fixtures — so a caller who passes them owns the whole
list.

***

### ignore?

> `readonly` `optional` **ignore?**: readonly `string`[]

Defined in: [src/node/peer-dependency-mismatches.ts:63](https://github.com/thekhegay/ngtrue/blob/main/src/node/peer-dependency-mismatches.ts#L63)

Packages to leave out of both directions, for the cases neither a manifest
nor a source scan can settle — a peer that exists to pin a transitive
range, or an import a bundler replaces.
