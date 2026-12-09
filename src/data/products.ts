import type { Lang } from '../i18n/company';

/**
 * 遊遊自有產品（單一來源）：產品頁、Header、Footer、首頁、llms.txt 共用。
 * 只放已上線、可對外使用的產品；未定名或未定價的（如 Drill）不要加。
 */
export type ProductSlug = 'hermes' | 'sign' | 'go' | 'ackbird';

interface ProductText {
  name: string;
  tagline: string;
  desc: string;
  features: string[];
  price: string;
  cta: string;
}

export interface Product {
  slug: ProductSlug;
  icon: string;
  url: string;
  /** 外部網站（新分頁開啟） */
  external: boolean;
  /** 次要連結（例如價格頁、驗證頁） */
  secondary?: { url: string; external: boolean; label: Record<Lang, string> };
  text: Record<Lang, ProductText>;
}

export const products: Product[] = [
  {
    slug: 'hermes',
    icon: 'ai',
    url: '/services/hermes',
    external: false,
    secondary: { url: '/services/hermes/pricing', external: false, label: { zh: '方案與價格', en: 'Pricing', ja: '料金' } },
    text: {
      zh: {
        name: '遊遊愛馬仕',
        tagline: '企業專屬 AI 工作空間',
        desc: '公司共用的 AI 工作團隊。每家公司一個獨立租戶，內建營運助理、共用技能庫、看板與排程，可以接 Google Drive 與瀏覽器代理。',
        features: ['獨立租戶與專屬儲存空間', '九個預設營運助理', '看板、排程與瀏覽器代理', '含 AI 模型用量'],
        price: '含稅月費 NT$6,000 起（3 人）',
        cta: '查看產品',
      },
      en: {
        name: 'Twouring Hermes',
        tagline: 'A dedicated AI workspace for your company',
        desc: 'A shared AI team for your company. Each company gets its own tenant with operations assistants, a shared skill library, boards and schedules, Google Drive and a browser agent.',
        features: ['Dedicated tenant and storage', 'Nine preset operations assistants', 'Boards, schedules and browser agent', 'AI model usage included'],
        price: 'From NT$6,000/mo incl. tax (3 users)',
        cta: 'View product',
      },
      ja: {
        name: 'Twouring Hermes',
        tagline: '自社専用のAIワークスペース',
        desc: '社内で共有するAIチーム。会社ごとに独立したテナントを用意し、業務アシスタント、共有スキル、ボード、スケジュール、Google Drive 連携、ブラウザエージェントを備えています。',
        features: ['独立テナントと専用ストレージ', '9つの業務アシスタント', 'ボード・スケジュール・ブラウザエージェント', 'AIモデル利用料込み'],
        price: '月額 NT$6,000（税込・3名）から',
        cta: '詳しく見る',
      },
    },
  },
  {
    slug: 'sign',
    icon: 'doc',
    url: 'https://sign.twouring.com/signup',
    external: true,
    secondary: { url: 'https://sign.twouring.com/trust/', external: true, label: { zh: '簽章驗證說明', en: 'Signature verification', ja: '署名の検証' } },
    text: {
      zh: {
        name: '遊遊簽',
        tagline: '線上簽署合約與文件',
        desc: '上傳 PDF、指定簽署人，對方收到信就能簽，不用註冊帳號。完成的文件附 PDF 數位簽章與完整稽核紀錄。',
        features: ['簽署人免註冊，用信箱連結簽署', 'PDF 數位簽章，金鑰存放於雲端 HSM', '附時間戳與完整稽核紀錄', '支援 MCP，可由 AI 助理代為建立簽署流程'],
        price: '開放註冊使用',
        cta: '免費註冊',
      },
      en: {
        name: 'Twouring Sign',
        tagline: 'Sign contracts and documents online',
        desc: 'Upload a PDF and add signers. They sign from an email link without creating an account. Completed documents carry a PDF digital signature and a full audit trail.',
        features: ['Signers need no account', 'PDF digital signature with keys held in a cloud HSM', 'Trusted timestamps and full audit trail', 'MCP support, so AI assistants can prepare signing requests'],
        price: 'Open sign-up',
        cta: 'Sign up free',
      },
      ja: {
        name: 'Twouring Sign（遊遊簽）',
        tagline: '契約書・文書のオンライン署名',
        desc: 'PDFをアップロードして署名者を指定するだけ。署名者はアカウント不要で、メールのリンクから署名できます。完了した文書にはPDF電子署名と監査ログが付きます。',
        features: ['署名者はアカウント登録不要', 'クラウドHSMで鍵を管理するPDF電子署名', 'タイムスタンプと監査ログ', 'MCP対応。AIアシスタントから署名依頼を作成可能'],
        price: '登録受付中',
        cta: '無料で登録',
      },
    },
  },
  {
    slug: 'go',
    icon: 'route',
    url: '/contact',
    external: false,
    text: {
      zh: {
        name: '遊遊短網址',
        tagline: 'go.twouring.com 短網址與點擊統計',
        desc: '把簡報、表單、活動報名這類長網址換成好記的 go.twouring.com/代碼，並記錄點擊次數與最後點擊時間。代碼建立後不能改，已經發出去的連結不會失效。',
        features: ['自訂代碼或自動產生 6 碼', '點擊次數與最後點擊時間', '只轉 http(s) 網址，擋掉轉址迴圈', '目前由遊遊團隊代為建立'],
        price: '遊遊客戶與合作夥伴可申請',
        cta: '來信申請',
      },
      en: {
        name: 'Twouring Go',
        tagline: 'Short links on go.twouring.com with click stats',
        desc: 'Turn long links to decks, forms and event sign-ups into go.twouring.com/your-code, with click counts and last-click time. Codes cannot be changed after creation, so links you have shared never break.',
        features: ['Custom code or auto-generated 6 characters', 'Click count and last-click time', 'http(s) targets only, no redirect loops', 'Currently created by the Twouring team on request'],
        price: 'Available to Twouring clients and partners',
        cta: 'Request access',
      },
      ja: {
        name: 'Twouring Go（遊遊短網址）',
        tagline: 'go.twouring.com の短縮URLとクリック数',
        desc: '資料、フォーム、イベント申込などの長いURLを go.twouring.com/コード に短縮し、クリック数と最終クリック日時を記録します。コードは作成後に変更できないため、共有済みのリンクが切れることはありません。',
        features: ['任意のコード、または6文字の自動生成', 'クリック数と最終クリック日時', 'http(s) のみ。リダイレクトのループを防止', '現在は Twouring チームが代行して作成'],
        price: 'Twouring のお客様・パートナー向け',
        cta: 'お問い合わせ',
      },
    },
  },
  {
    slug: 'ackbird',
    icon: 'globe',
    url: 'https://ackbird.twouring.com/',
    external: true,
    text: {
      zh: {
        name: 'Ackbird',
        tagline: '替美國進口商追亞洲工廠的訂單',
        desc: '客戶把未結的採購單交給我們，我們用電話、傳真和 email，以工廠的語言在當地上班時間聯絡台灣、日本、越南的供應商，每天早上寄一份交期狀態報告。',
        features: ['台灣、日本、越南工廠', '中文、日文、越南文、英文', '每天一份 PO 狀態報告', '30 天免費試用，不用安裝軟體'],
        price: '試用後依追蹤中的 PO 數按月計費',
        cta: '前往 Ackbird',
      },
      en: {
        name: 'Ackbird',
        tagline: 'We chase your suppliers in Asia',
        desc: 'US importers send us their open purchase orders. We call, fax and email factories in Taiwan, Japan and Vietnam, in their language and during their business hours, and send one status report every morning.',
        features: ['Factories in Taiwan, Japan and Vietnam', 'Mandarin, Japanese, Vietnamese and English', 'One PO status report every morning', 'Free 30-day trial, no software to install'],
        price: 'Monthly fee by active POs after the trial',
        cta: 'Visit Ackbird',
      },
      ja: {
        name: 'Ackbird',
        tagline: '米国の輸入企業に代わり、アジアの工場を追いかける',
        desc: '未完了の発注書をお預かりし、台湾・日本・ベトナムの工場に、現地の言語と営業時間で電話・FAX・メールで確認します。毎朝、納期ステータスのレポートをお送りします。',
        features: ['台湾・日本・ベトナムの工場', '中国語・日本語・ベトナム語・英語', '毎朝のPOステータスレポート', '30日間の無料トライアル、ソフト導入不要'],
        price: 'トライアル後は追跡中のPO数に応じた月額',
        cta: 'Ackbird を見る',
      },
    },
  },
];

export const productLabels: Record<Lang, { group: string; overview: string; groupLead: string }> = {
  zh: { group: '自有產品', overview: '全部產品', groupLead: '遊遊自己開發、維運的軟體與服務，可直接註冊或申請試用。' },
  en: { group: 'Our products', overview: 'All products', groupLead: 'Software and services Twouring builds and runs itself. Sign up or start a trial directly.' },
  ja: { group: '自社プロダクト', overview: 'プロダクト一覧', groupLead: 'Twouring が自社で開発・運用するソフトウェアとサービス。すぐに登録・トライアルできます。' },
};
