/** 公司全名，一律全大寫 / full company name, always in capitals */
export const COMPANY = 'MY SYNERGY O2 SOLAR POWER SDN. BHD.';
/** SSM 新註冊號碼 / company registration number */
export const SSM = '202201044084';

/** 官網，依語言開對應的頁面 / main website, in the visitor's language */
export const SITE = { en: 'https://singersolar.asia/', zh: 'https://singersolar.asia/zh/', ms: 'https://singersolar.asia/bm/' } as const;

/**
 * 聯絡方式：填好後「聯絡我們」卡片才會出現 / contact details — the "Contact us" step turns on once these are filled.
 * whatsapp：國碼開頭、只有數字，例如 60123456789（不要 + 或空格）/ digits only with country code.
 */
export const CONTACT = {
  whatsapp: '601153363999',
  /** 顯示給客人看的寫法 / how the number is shown */
  whatsappLabel: '+60 11-5336 3999',
  /** 之後可能會改，只改這裡 / may change later; this is the only place to edit */
  email: 'bp.mysyg@gmail.com',
};
