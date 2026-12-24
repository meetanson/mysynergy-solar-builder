import { useEffect, useReducer } from 'react';
import { COMPONENT_BY_ID, IMPACT, type CaseType } from '../config/components';
import type { Qty } from '../lib/calc';
import { BOOTH } from '../config/booth';
import { ENTRY } from '../lib/entry';
import { recommend } from '../lib/impact';
import { clearStoredQuotes, loadDraft, loadQuotes, saveDraft, saveQuotes, type QuoteEntry } from './quoteStorage';

export type { QuoteEntry };

export interface State {
  caseType: CaseType | null;
  /** 目前 qty 和 bill 屬於哪個案件 / the case the current qty and bill belong to */
  buildCase: CaseType | null;
  qty: Qty;
  bill: number;
  quotes: QuoteEntry[];
  /** 還沒自己加減過配件：電費一改就重新配 / no manual changes yet, so the system follows the bill */
  auto: boolean;
}

type Action =
  | { type: 'setCase'; caseType: CaseType | null }
  | { type: 'inc'; id: string }
  | { type: 'dec'; id: string }
  | { type: 'match' }
  | { type: 'setBill'; bill: number }
  | { type: 'startOver' }
  | { type: 'restore'; qty: Qty; quotes: QuoteEntry[] }
  | { type: 'addQuote' };

/** 現在的配件是不是剛好等於依電費配的那一套 / is this exactly the matched system? */
function matches(caseType: CaseType | null, qty: Qty, bill: number) {
  const key = (q: Qty) => Object.entries(q).sort().join();
  return caseType !== null && key(qty) === key(recommend(caseType, bill));
}

export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'setCase': {
      if (action.caseType === state.caseType) return state;
      // 回到選案件畫面，或再選同一種案件時，保留已配好的內容 / going back, or re-picking the same case, keeps the build
      if (!action.caseType || action.caseType === state.buildCase) return { ...state, caseType: action.caseType };
      return { ...state, caseType: action.caseType, buildCase: action.caseType, qty: recommend(action.caseType, IMPACT[action.caseType].defaultBill), bill: IMPACT[action.caseType].defaultBill, auto: true };
    }
    case 'inc': {
      const comp = COMPONENT_BY_ID[action.id];
      if (!comp) return state;
      const cur = state.qty[action.id] ?? 0;
      if (cur >= comp.maxQty) return state;
      const next = Math.min(comp.maxQty, cur + (comp.step ?? 1));
      const qty: Qty = { ...state.qty, [action.id]: next };
      // 同類別只能選一種型號：換掉其他型號 / exclusive category: replace the other model
      if (comp.exclusive && cur === 0) {
        for (const id of Object.keys(qty)) {
          if (id !== action.id && COMPONENT_BY_ID[id]?.category === comp.category) delete qty[id];
        }
      }
      return { ...state, qty, auto: false };
    }
    case 'dec': {
      const comp = COMPONENT_BY_ID[action.id];
      const cur = state.qty[action.id] ?? 0;
      if (!comp || cur === 0) return state;
      const next = Math.max(0, cur - (comp.step ?? 1));
      const qty: Qty = { ...state.qty, [action.id]: next };
      if (next === 0) delete qty[action.id];
      return { ...state, qty, auto: false };
    }
    case 'match': // 依電費重新配 / match the parts to the bill
      return state.caseType ? { ...state, qty: recommend(state.caseType, state.bill), auto: true } : state;
    case 'setBill':
      return { ...state, bill: action.bill, ...(state.auto && state.caseType && { qty: recommend(state.caseType, action.bill) }) };
    case 'startOver':
      // 清空正在組的數量，也丟掉已存報價。Clear the draft and the saved quote list.
      return { ...state, qty: {}, quotes: [], auto: false };
    case 'restore': // 復原 / undo
      return { ...state, qty: action.qty, quotes: action.quotes, auto: matches(state.buildCase, action.qty, state.bill) };
    case 'addQuote':
      if (!state.caseType || Object.keys(state.qty).length === 0) return state;
      const nextId = state.quotes.reduce((max, q) => (q.id > max ? q.id : max), 0) + 1;
      return {
        ...state,
        quotes: [
          { id: nextId, caseType: state.caseType, qty: { ...state.qty }, bill: state.bill },
          ...state.quotes,
        ],
      };
  }
}

function init(): State {
  const blank: State = { caseType: null, buildCase: null, qty: {}, bill: IMPACT.residential.defaultBill, quotes: loadQuotes(), auto: true };
  if (BOOTH) return blank;
  const { caseType } = ENTRY;
  if (caseType) {
    const bill = ENTRY.bill ?? IMPACT[caseType].defaultBill;
    return { ...blank, caseType, buildCase: caseType, bill, qty: recommend(caseType, bill) };
  }
  const draft = loadDraft();
  return draft ? { ...blank, ...draft, buildCase: draft.caseType, auto: matches(draft.caseType, draft.qty, draft.bill) } : blank;
}

export function useBuild() {
  const [state, dispatch] = useReducer(reducer, undefined, init);
  useEffect(() => {
    if (state.quotes.length === 0) clearStoredQuotes();
    else saveQuotes(state.quotes);
  }, [state.quotes]);
  const { caseType, qty, bill } = state;
  useEffect(() => {
    if (!BOOTH) saveDraft(caseType && { caseType, qty, bill });
  }, [caseType, qty, bill]);
  return [state, dispatch] as const;
}
