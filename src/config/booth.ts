/**
 * 展覽模式：網址加上 ?booth 才開啟，給攤位共用平板用 / booth mode for a shared tablet, on only when the address has ?booth
 * 多了「下一位」按鈕、閒置自動清空，每次載入都從第一頁開始。一般客人的手機不受影響。
 */
export const BOOTH = typeof location !== 'undefined' && new URLSearchParams(location.search).has('booth');
/** 多久沒人碰就詢問 / idle time before asking */
export const IDLE_MS = 120_000;
/** 詢問後倒數幾秒自動清空 / countdown before clearing */
export const COUNTDOWN_S = 20;
