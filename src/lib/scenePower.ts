import type { SceneMode } from '../components/Buildings';
import type { Summary } from './calc';
import type { Impact } from './impact';

export type PowerSource = 'solar' | 'battery' | 'grid' | 'off' | 'needInverter';

/** 這個時段家裡的電從哪來 / where the building's power comes from in each scene */
export function scenePower(mode: SceneMode, summary: Pick<Summary, 'kwp' | 'inverterKw'>, impact: Pick<Impact, 'usableKwh' | 'batteryHours'>): PowerSource {
  const inverter = summary.inverterKw > 0;
  const missing = !inverter && (mode === 'day' ? summary.kwp > 0 : impact.usableKwh > 0);
  if (missing) return 'needInverter';
  if (mode === 'day') return summary.kwp > 0 ? 'solar' : 'grid';
  if (mode === 'night') return impact.batteryHours > 0 ? 'battery' : 'grid';
  return impact.usableKwh > 0 ? 'battery' : 'off';
}
