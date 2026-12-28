declare const SIZES: readonly ['sm', 'md'];
declare const MAP: {
  readonly a: 1;
  readonly b: 'two';
};
declare const SHAPES: readonly [{ readonly round: boolean }];
declare const TONES: readonly { readonly tone: string }[];
declare enum Color {
  Red = 0,
}
declare const COLORS: readonly Color[];
type Key = 'a';

export type Size = (typeof SIZES)[number];
export type Value = (typeof MAP)[keyof typeof MAP];
export type Shape = (typeof SHAPES)[number];
export type Toned = (typeof TONES)[number];
export type Tint = (typeof COLORS)[number];
export type Keyed = (typeof MAP)[Key];
export {};
