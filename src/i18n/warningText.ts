import type { Warning } from '../lib/calc';
import type { useT } from './LanguageContext';

export function warningText(w: Warning, t: ReturnType<typeof useT>['t']) {
  if (w.kind === 'noInverter') return t('warnNoInverter');
  if (w.kind === 'oversize') return t('warnOversize');
  return t('warnRange', { kwp: w.kwp, min: w.min, max: w.max });
}
