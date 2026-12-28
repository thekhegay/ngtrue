import type { Chart, Series, Settings, Fallback, Deep, Lost } from './named.js';
import type * as named from './named.js';
import type { Anything } from './star.js';
import type { Gone } from './plain.js';
import type { Claimed } from './mixed.js';

export declare class Widget {
  chart: Chart;
  series: Series;
  settings: Settings;
  fallback: Fallback;
  deep: Deep;
  qualified: named.Chart;
  inline: import('./named.js').Series;
  anything: Anything;
  gone: Gone;
  lost: Lost;
  claimed: Claimed;
  noDefault: import('./star.js').default;
}
