/** 遊遊愛馬仕方案（含稅月費）。須與 hermes.twouring.com portal/billing.py 的 PLANS 一致。 */
export const HERMES_PLANS = [
  { id: 'starter', name: '起步版', seats: 3, price: 6000 },
  { id: 'team', name: '團隊版', seats: 10, price: 12000 },
  { id: 'enterprise', name: '企業版', seats: 20, price: 20000 },
] as const;

export const HERMES_TERMS = [
  { months: 1, label: '1 個月' },
  { months: 6, label: '6 個月' },
  { months: 12, label: '12 個月' },
] as const;

export const HERMES_TRIAL_DAYS = 14;

/** 試用背景資料選項。須與 hermes.twouring.com portal/billing.py 的 PROFILE_FIELDS 一致（後端會驗證）。 */
export const HERMES_PROFILE_OPTIONS = {
  industry: ['製造業', '批發零售', '餐飲住宿', '資訊科技', '專業服務（顧問、會計、法律、設計）', '營建工程', '運輸物流', '金融保險', '醫療照護', '教育訓練', '政府與非營利', '其他'],
  company_size: ['1–9 人', '10–29 人', '30–99 人', '100–299 人', '300 人以上'],
  role: ['我是決策者', '我負責評估並提案', '我是使用者'],
  timeline: ['一個月內', '一到三個月', '三到六個月', '還在了解'],
  ai_tools: ['ChatGPT', 'Claude', 'Gemini', 'Microsoft Copilot', '其他', '尚未使用'],
  source: ['Google 搜尋', '社群媒體', '線上說明會', '遊遊 AI 內訓', '朋友或合作夥伴介紹', '經濟部 AI 工具庫', '其他'],
} as const;

/** 試用限制（顯示用）。實際限制在 portal 以環境變數 PORTAL_TRIAL_* 設定。 */
export const HERMES_TRIAL_LIMITS = { seats: 3, chats: 100, crons: 3 } as const;
