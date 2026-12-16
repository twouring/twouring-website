import type { Lang } from '../i18n/company';

/**
 * 遊遊自有產品（單一來源）：產品總覽、各產品介紹頁、Header、Footer、首頁、llms.txt 共用。
 * 規則（KK 2026-12-09）：每個產品都要有官網介紹頁，站內入口一律先連介紹頁，介紹頁再連到產品本身。
 * 只放已上線、可對外使用的產品。價格未公開的寫「依需求報價」，不要自行填數字。
 */
export type ProductSlug = 'hermes' | 'sign' | 'go' | 'ackbird' | 'drill';

interface Step { t: string; d: string }
interface Faq { q: string; a: string }

interface ProductText {
  name: string;
  tagline: string;
  desc: string;
  features: string[];
  price: string;
  /** 介紹頁主按鈕（連到產品本身） */
  appCta: string;
  /** 介紹頁內容（愛馬仕沿用既有服務頁，這幾欄留空） */
  lead: string;
  who: string[];
  steps: Step[];
  faq: Faq[];
}

export interface Product {
  slug: ProductSlug;
  icon: string;
  /** 產品符號（遊遊家族 logo，2026-12-09） */
  logo: string;
  /** 官網介紹頁（站內路徑）。愛馬仕沿用既有服務頁。 */
  page: string;
  /** 產品本身（介紹頁的主按鈕）；null＝介紹頁內嵌建立表單（短網址） */
  appUrl: string | null;
  appExternal: boolean;
  /** 次要連結（驗證頁等） */
  secondary?: { url: string; external: boolean; label: Record<Lang, string> };
  text: Record<Lang, ProductText>;
}

export const products: Product[] = [
  {
    slug: 'hermes',
    icon: 'ai',
    logo: '/brand/products/hermes.svg',
    page: '/services/hermes',
    appUrl: '/services/hermes/pricing',
    appExternal: false,
    text: {
      zh: {
        name: '遊遊愛馬仕',
        tagline: '企業專屬 AI 工作空間',
        desc: '公司共用的 AI 工作團隊。每家公司一個獨立租戶，內建營運助理、共用技能庫、看板與排程，可以接 Google Drive 與瀏覽器代理。',
        features: ['獨立租戶與專屬儲存空間', '九個預設營運助理', '看板、排程與瀏覽器代理', '含 AI 模型用量'],
        price: '含稅月費 NT$6,000 起（3 人）',
        appCta: '方案與價格',
        lead: '', who: [], steps: [], faq: [],
      },
      en: {
        name: 'Twouring Hermes',
        tagline: 'A dedicated AI workspace for your company',
        desc: 'A shared AI team for your company. Each company gets its own tenant with operations assistants, a shared skill library, boards and schedules, Google Drive and a browser agent.',
        features: ['Dedicated tenant and storage', 'Nine preset operations assistants', 'Boards, schedules and browser agent', 'AI model usage included'],
        price: 'From NT$6,000/mo incl. tax (3 users)',
        appCta: 'Pricing',
        lead: '', who: [], steps: [], faq: [],
      },
      ja: {
        name: 'Twouring Hermes',
        tagline: '自社専用のAIワークスペース',
        desc: '社内で共有するAIチーム。会社ごとに独立したテナントを用意し、業務アシスタント、共有スキル、ボード、スケジュール、Google Drive 連携、ブラウザエージェントを備えています。',
        features: ['独立テナントと専用ストレージ', '9つの業務アシスタント', 'ボード・スケジュール・ブラウザエージェント', 'AIモデル利用料込み'],
        price: '月額 NT$6,000（税込・3名）から',
        appCta: '料金',
        lead: '', who: [], steps: [], faq: [],
      },
    },
  },
  {
    slug: 'sign',
    icon: 'doc',
    logo: '/brand/products/sign.svg',
    page: '/products/sign',
    appUrl: 'https://sign.twouring.com/signup',
    appExternal: true,
    secondary: { url: 'https://sign.twouring.com/trust/', external: true, label: { zh: '簽章驗證說明', en: 'Signature verification', ja: '署名の検証' } },
    text: {
      zh: {
        name: '遊遊簽',
        tagline: '免費線上簽署合約與文件',
        desc: '上傳 PDF、指定簽署人，對方收到信就能簽，不用註冊帳號。完成的文件附 PDF 數位簽章與完整稽核紀錄。',
        features: ['簽署人免註冊，用信箱連結簽署', 'PDF 數位簽章，金鑰存放於雲端 HSM', '附時間戳與完整稽核紀錄', '支援 MCP，可由 AI 助理代為建立簽署流程'],
        price: '免費',
        appCta: '免費註冊使用',
        lead: '合約、同意書、報價單，上傳 PDF 就能請對方線上簽。簽署人不用註冊，完成的文件帶 PDF 數位簽章與稽核紀錄，Acrobat 打開就能驗證。',
        who: ['常要客戶或廠商回簽報價、合約的業務與行政', '要收員工、學員同意書的人資與活動主辦', '不想為簽幾份文件就付月費的小團隊'],
        steps: [
          { t: '上傳 PDF', d: '註冊後上傳文件，在要簽的地方放簽名、日期、文字欄位。' },
          { t: '指定簽署人', d: '填對方的姓名和信箱，可以設定簽署順序。' },
          { t: '對方用信箱連結簽署', d: '對方不用註冊，點信裡的連結就能簽，手機也可以。' },
          { t: '自動寄回完成檔', d: '全部簽完後，每個人都會收到附數位簽章的完成檔與稽核紀錄。' },
        ],
        faq: [
          { q: '真的免費嗎？', a: '是。註冊、上傳、寄出簽署都不收費。' },
          { q: '簽完的文件有法律效力嗎？', a: '文件附 PDF 數位簽章與時間戳，並保留誰在什麼時間、從哪裡簽署的稽核紀錄，可作為電子簽章的佐證。個別文件是否需要特定形式（例如法規要求的憑證簽章），請依該文件的規定判斷。' },
          { q: '怎麼確認文件沒被改過？', a: '用 Adobe Acrobat 打開完成檔，可以看到簽章狀態；文件被改過簽章就會失效。驗證步驟與憑證下載在簽章驗證說明頁。' },
          { q: '可以讓 AI 助理幫我送簽嗎？', a: '可以。遊遊簽提供 MCP 端點 https://sign.twouring.com/mcp，在支援 MCP 的 AI 工具填入網址並登入授權，就能請 AI 建立與寄出簽署。' },
        ],
      },
      en: {
        name: 'Twouring Sign',
        tagline: 'Free online signing for contracts and documents',
        desc: 'Upload a PDF and add signers. They sign from an email link without creating an account. Completed documents carry a PDF digital signature and a full audit trail.',
        features: ['Signers need no account', 'PDF digital signature with keys held in a cloud HSM', 'Trusted timestamps and full audit trail', 'MCP support, so AI assistants can prepare signing requests'],
        price: 'Free',
        appCta: 'Sign up free',
        lead: 'Contracts, consent forms and quotes: upload a PDF and ask people to sign online. Signers need no account, and completed documents carry a PDF digital signature and an audit trail you can verify in Acrobat.',
        who: ['Sales and admin teams who send quotes and contracts for signature', 'HR and event organisers collecting consent forms', 'Small teams who don’t want a monthly fee to sign a few documents'],
        steps: [
          { t: 'Upload a PDF', d: 'Sign up, upload the document and place signature, date and text fields.' },
          { t: 'Add signers', d: 'Enter names and emails, and set a signing order if you need one.' },
          { t: 'They sign from email', d: 'Signers click the link in the email and sign, on desktop or phone. No account needed.' },
          { t: 'Everyone gets the final copy', d: 'When all have signed, each person receives the digitally signed PDF and the audit trail.' },
        ],
        faq: [
          { q: 'Is it really free?', a: 'Yes. Signing up, uploading and sending documents for signature cost nothing.' },
          { q: 'Are signed documents legally valid?', a: 'Each document carries a PDF digital signature, a trusted timestamp and an audit trail of who signed when and from where, which serve as evidence of an electronic signature. Whether a specific document needs a particular form of signature depends on the rules that apply to it.' },
          { q: 'How do I check a document hasn’t been changed?', a: 'Open the final PDF in Adobe Acrobat to see the signature status; any change invalidates it. Steps and certificate downloads are on the verification page.' },
          { q: 'Can an AI assistant send documents for me?', a: 'Yes. Twouring Sign has an MCP endpoint at https://sign.twouring.com/mcp. Add it to an MCP-capable AI tool and sign in to authorise it.' },
        ],
      },
      ja: {
        name: 'Twouring Sign（遊遊簽）',
        tagline: '契約書・文書を無料でオンライン署名',
        desc: 'PDFをアップロードして署名者を指定するだけ。署名者はアカウント不要で、メールのリンクから署名できます。完了した文書にはPDF電子署名と監査ログが付きます。',
        features: ['署名者はアカウント登録不要', 'クラウドHSMで鍵を管理するPDF電子署名', 'タイムスタンプと監査ログ', 'MCP対応。AIアシスタントから署名依頼を作成可能'],
        price: '無料',
        appCta: '無料で登録',
        lead: '契約書、同意書、見積書。PDFをアップロードすれば、オンラインで署名を依頼できます。署名者は登録不要。完了した文書にはPDF電子署名と監査ログが付き、Acrobat で検証できます。',
        who: ['見積書や契約書の署名を取引先に依頼する営業・管理部門', '同意書を集める人事・イベント主催者', '数枚の署名のために月額費用を払いたくない小規模チーム'],
        steps: [
          { t: 'PDFをアップロード', d: '登録後に文書をアップロードし、署名・日付・テキスト欄を配置します。' },
          { t: '署名者を指定', d: '氏名とメールアドレスを入力。署名の順番も設定できます。' },
          { t: 'メールのリンクから署名', d: '署名者は登録不要。メールのリンクから、スマートフォンでも署名できます。' },
          { t: '完了版を自動送付', d: '全員の署名が終わると、電子署名付きPDFと監査ログが全員に届きます。' },
        ],
        faq: [
          { q: '本当に無料ですか？', a: 'はい。登録、アップロード、署名依頼の送信に費用はかかりません。' },
          { q: '署名した文書に法的効力はありますか？', a: 'PDF電子署名とタイムスタンプ、誰がいつどこから署名したかの監査ログが残り、電子署名の証跡になります。特定の形式が求められる文書かどうかは、その文書に適用される規定に従ってご判断ください。' },
          { q: '改ざんされていないか確認できますか？', a: 'Adobe Acrobat で完了版を開くと署名の状態が表示され、改変されると無効になります。手順と証明書は検証ページにあります。' },
          { q: 'AIアシスタントから署名依頼できますか？', a: 'はい。MCPエンドポイント https://sign.twouring.com/mcp をMCP対応のAIツールに登録し、ログインして許可すれば利用できます。' },
        ],
      },
    },
  },
  {
    slug: 'go',
    icon: 'route',
    logo: '/brand/products/go.svg',
    page: '/products/go',
    appUrl: null,
    appExternal: false,
    text: {
      zh: {
        name: '遊遊短網址',
        tagline: '免費、免登入的短網址',
        desc: '把簡報、表單、活動報名這類長網址換成好記的 go.twouring.com/代碼。免費、不用登入，貼上網址就能產生。',
        features: ['免費、免登入', '可自訂代碼，或自動產生 6 碼', '只轉 http(s) 網址，擋掉轉址迴圈', '代碼建立後不會被改掉，已發出的連結不會失效'],
        price: '免費',
        appCta: '建立短網址',
        lead: '貼上長網址，馬上拿到 go.twouring.com 開頭的短網址。免費、不用登入，適合印在簡報、海報、名片和訊息裡。',
        who: ['要把報名表、簡報、雲端資料夾連結印在紙本上的人', '在 LINE、簡訊裡分享連結，不想讓網址太長的人', '要一個好唸、好記網址的活動與課程主辦'],
        steps: [
          { t: '貼上長網址', d: '必須是 http:// 或 https:// 開頭的完整網址。' },
          { t: '選擇代碼', d: '自己取一個好記的代碼（至少 4 字，小寫英數與「-」），或留空自動產生 6 碼。' },
          { t: '複製短網址', d: '建立後立刻可用，點複製就能貼到任何地方。' },
        ],
        faq: [
          { q: '要註冊帳號嗎？', a: '不用。這個頁面直接建立，免費也不用登入。' },
          { q: '短網址會過期嗎？', a: '不會自動過期。代碼建立後也不能改，已經發出去的連結不會被換掉。' },
          { q: '建立後可以修改或刪除嗎？', a: '免登入建立的短網址沒有管理介面。網址填錯就重建一個；要停用請來信 us@twouring.com，並附上短網址。' },
          { q: '有什麼網址不能用？', a: '只能轉到 http(s) 網址，不能轉回 go.twouring.com 本身。用於詐騙、釣魚或惡意程式的短網址會直接停用。' },
        ],
      },
      en: {
        name: 'Twouring Go',
        tagline: 'Free short links, no sign-in',
        desc: 'Turn long links to decks, forms and event sign-ups into go.twouring.com/your-code. Free, no account needed: paste a link and get a short one.',
        features: ['Free, no sign-in', 'Custom code or auto-generated 6 characters', 'http(s) targets only, no redirect loops', 'Codes never change, so shared links keep working'],
        price: 'Free',
        appCta: 'Create a short link',
        lead: 'Paste a long link and get a go.twouring.com short link right away. Free and no sign-in, handy for slides, posters, business cards and messages.',
        who: ['Anyone printing sign-up forms, decks or shared folders on paper', 'People sharing links in chat apps and SMS', 'Event and course organisers who want a link that’s easy to say'],
        steps: [
          { t: 'Paste a long link', d: 'It must be a full address starting with http:// or https://.' },
          { t: 'Pick a code', d: 'Choose your own (at least 4 characters: lowercase letters, numbers and “-”) or leave it blank for a random 6-character code.' },
          { t: 'Copy the short link', d: 'It works immediately. Copy it and paste it anywhere.' },
        ],
        faq: [
          { q: 'Do I need an account?', a: 'No. Create links right on this page, free and without signing in.' },
          { q: 'Do short links expire?', a: 'No. Codes also can’t be changed after creation, so links you’ve shared stay the same.' },
          { q: 'Can I edit or delete a link?', a: 'Links created without signing in have no dashboard. If the target is wrong, create a new one; to disable a link, email us@twouring.com with the short link.' },
          { q: 'Which links are not allowed?', a: 'Only http(s) targets, and not go.twouring.com itself. Links used for scams, phishing or malware are disabled.' },
        ],
      },
      ja: {
        name: 'Twouring Go（遊遊短網址）',
        tagline: '無料・ログイン不要の短縮URL',
        desc: '資料、フォーム、イベント申込などの長いURLを go.twouring.com/コード に短縮します。無料・ログイン不要で、URLを貼るだけで作成できます。',
        features: ['無料・ログイン不要', '任意のコード、または6文字の自動生成', 'http(s) のみ。リダイレクトのループを防止', 'コードは変更されず、共有済みのリンクが切れない'],
        price: '無料',
        appCta: '短縮URLを作成',
        lead: '長いURLを貼るだけで、go.twouring.com の短縮URLがすぐに作れます。無料・ログイン不要。スライド、ポスター、名刺、メッセージに。',
        who: ['申込フォームや資料のリンクを紙に印刷する方', 'チャットやSMSでリンクを共有する方', '口頭で伝えやすいURLがほしいイベント・講座の主催者'],
        steps: [
          { t: '長いURLを貼り付け', d: 'http:// または https:// で始まる完全なURLが必要です。' },
          { t: 'コードを選ぶ', d: '覚えやすいコード（4文字以上、小文字英数字と「-」）を指定するか、空欄で6文字を自動生成します。' },
          { t: '短縮URLをコピー', d: '作成後すぐに使えます。コピーしてどこにでも貼り付けられます。' },
        ],
        faq: [
          { q: 'アカウント登録は必要ですか？', a: '不要です。このページから無料・ログインなしで作成できます。' },
          { q: '短縮URLに有効期限はありますか？', a: 'ありません。コードは作成後に変更できないため、共有済みのリンクが変わることもありません。' },
          { q: '作成後に編集・削除できますか？', a: 'ログインなしで作成したリンクには管理画面がありません。誤りがあれば作り直してください。停止したい場合は短縮URLを添えて us@twouring.com までご連絡ください。' },
          { q: '使えないURLはありますか？', a: 'http(s) のみで、go.twouring.com 自身には転送できません。詐欺、フィッシング、マルウェアに使われたリンクは停止します。' },
        ],
      },
    },
  },
  {
    slug: 'ackbird',
    icon: 'globe',
    logo: '/brand/products/ackbird.svg',
    page: '/products/ackbird',
    appUrl: 'https://ackbird.twouring.com/',
    appExternal: true,
    text: {
      zh: {
        name: 'Ackbird',
        tagline: '替美國進口商追亞洲工廠的訂單',
        desc: '客戶把未結的採購單交給我們，我們用電話、傳真和 email，以工廠的語言在當地上班時間聯絡台灣、日本、越南的供應商，每天早上寄一份交期狀態報告。',
        features: ['台灣、日本、越南工廠', '中文、日文、越南文、英文', '每天一份 PO 狀態報告', '30 天免費試用，不用安裝軟體'],
        price: '30 天免費試用；之後依追蹤中的 PO 數按月計費',
        appCta: '前往 Ackbird 官網',
        lead: '美國進口商的採購人員常要半夜打電話到亞洲問交期。Ackbird 接手這件事：用工廠聽得懂的語言、在當地上班時間追，每天早上把每張採購單的狀態整理成一份報告。',
        who: ['向台灣、日本、越南工廠下單的美國進口商', '採購人力有限、PO 數量多的貿易與製造商', '常因交期延誤、文件缺漏而被動應變的團隊'],
        steps: [
          { t: '交出未結採購單', d: '一份試算表或系統匯出檔，有供應商聯絡人更好。' },
          { t: '我們聯絡供應商', d: '用電話、傳真、email，以對方的語言在當地上班時間追問。' },
          { t: '每天早上收報告', d: '每張 PO 一行：已確認、延誤或文件缺漏，問題當天標出。' },
        ],
        faq: [
          { q: '供應商需要註冊什麼嗎？', a: '不用。我們用對方原本的方式聯絡：電話、傳真和 email。' },
          { q: '訂單資料安全嗎？', a: '開始前先簽客戶的保密協議（NDA）。資料只用來追蹤訂單，試用後不續用就刪除。' },
          { q: '目前服務哪些客戶？', a: 'Ackbird 目前只服務美國進口商，官網與服務語言是英文。' },
        ],
      },
      en: {
        name: 'Ackbird',
        tagline: 'We chase your suppliers in Asia',
        desc: 'US importers send us their open purchase orders. We call, fax and email factories in Taiwan, Japan and Vietnam, in their language and during their business hours, and send one status report every morning.',
        features: ['Factories in Taiwan, Japan and Vietnam', 'Mandarin, Japanese, Vietnamese and English', 'One PO status report every morning', 'Free 30-day trial, no software to install'],
        price: 'Free 30-day trial, then a monthly fee by active POs',
        appCta: 'Visit Ackbird',
        lead: 'Buyers at US importers often call Asia at night to chase ship dates. Ackbird takes that over: we follow up in the factory’s language during their business day and send you one report on every PO each morning.',
        who: ['US importers buying from factories in Taiwan, Japan and Vietnam', 'Trading and manufacturing teams with many POs and few buyers', 'Teams that keep finding out about delays too late'],
        steps: [
          { t: 'Send your open POs', d: 'A spreadsheet or a system export. Supplier contacts help.' },
          { t: 'We contact your suppliers', d: 'By phone, fax and email, in their language, during their business hours.' },
          { t: 'Get a report every morning', d: 'One line per PO: confirmed, late or missing documents. Problems flagged the same day.' },
        ],
        faq: [
          { q: 'Do my suppliers have to sign up?', a: 'No. We contact them the way they already work: phone, fax and email.' },
          { q: 'Is my order data safe?', a: 'We sign your NDA first. Your data is only used to follow up on your orders and is deleted if you don’t continue after the trial.' },
          { q: 'Who is Ackbird for?', a: 'Ackbird currently serves US importers only.' },
        ],
      },
      ja: {
        name: 'Ackbird',
        tagline: '米国の輸入企業に代わり、アジアの工場を追いかける',
        desc: '未完了の発注書をお預かりし、台湾・日本・ベトナムの工場に、現地の言語と営業時間で電話・FAX・メールで確認します。毎朝、納期ステータスのレポートをお送りします。',
        features: ['台湾・日本・ベトナムの工場', '中国語・日本語・ベトナム語・英語', '毎朝のPOステータスレポート', '30日間の無料トライアル、ソフト導入不要'],
        price: '30日間無料、その後は追跡中のPO数に応じた月額',
        appCta: 'Ackbird サイトへ',
        lead: '米国の輸入企業の購買担当は、夜中にアジアへ電話して納期を確認することがよくあります。Ackbird はその作業を引き受け、工場の言語と営業時間で確認し、毎朝すべての発注書の状況をレポートにまとめます。',
        who: ['台湾・日本・ベトナムの工場から仕入れる米国の輸入企業', '発注書が多く購買担当が少ない商社・メーカー', '納期遅延や書類不足に後手で対応しているチーム'],
        steps: [
          { t: '未完了の発注書を送付', d: 'スプレッドシートやシステムの出力で構いません。仕入先の連絡先があればなお良いです。' },
          { t: '仕入先に連絡', d: '電話・FAX・メールで、相手の言語と営業時間に確認します。' },
          { t: '毎朝レポートを受け取る', d: 'POごとに1行。確定、遅延、書類不足を当日中に知らせます。' },
        ],
        faq: [
          { q: '仕入先に登録は必要ですか？', a: '不要です。電話・FAX・メールなど、相手がふだん使う方法で連絡します。' },
          { q: '注文データは安全ですか？', a: '開始前に秘密保持契約（NDA）を締結します。データは注文の追跡にのみ使い、継続しない場合は削除します。' },
          { q: '対象のお客様は？', a: '現在は米国の輸入企業のみを対象としています。' },
        ],
      },
    },
  },
  {
    slug: 'drill',
    icon: 'target',
    logo: '/brand/products/drill.svg',
    page: '/products/drill',
    appUrl: 'https://drill.twouring.com/',
    appExternal: true,
    secondary: { url: 'https://calendar.app.google/73hcBtdZZ6cGRrak9', external: true, label: { zh: '預約 30 分鐘說明', en: 'Book a 30-minute briefing', ja: '30分の説明を予約' } },
    text: {
      zh: {
        name: '遊遊實戰場',
        tagline: '看得出同仁會不會用 AI 開發',
        desc: '工程師抽一道題，向一位會刁難的 AI 產品經理問出需求，用自己的 Codex 或 Claude 寫程式，拿資料送驗收。結束後主管拿到一份成效報告：每個人問了什麼、做到哪、卡在哪。',
        features: ['抽題、問需求、開發、送驗收，全程留下紀錄', '結束後交付給主管的成效報告', '題目全部使用虛構資料', '單場或系列，依需求報價'],
        price: '依需求報價',
        appCta: '前往遊遊實戰場',
        lead: '買了 AI 工具，卻說不出團隊用得好不好。實戰場讓學員在有限時間裡把一道題從需求做到驗收，主管看到的是每個人實際怎麼做，不是課後問卷分數。',
        who: ['有 5–30 位工程師的企業 IT 部門、醫院資訊部、AI 中心', '想導入 Codex 或 Claude Code，但不確定同仁會不會用的主管', '想訓練新進工程師「先問需求再寫程式」的 SI 或軟體公司'],
        steps: [
          { t: '抽題', d: '每位學員抽一道題。題目附虛構資料，需求刻意寫得模糊，跟真實工作一樣。' },
          { t: '向 AI 產品經理問需求', d: 'AI 產品經理只回答被問到的事，不會主動把規格給你。問到的邊界與口徑會記成決策。' },
          { t: '用自己的 AI 工具開發並送驗收', d: '學員用 Codex 或 Claude Code 寫程式，拿實際跑出的結果證明符合需求。' },
          { t: '主管拿到成效報告', d: '提問數、需求數、決策數、驗收通過數，以及講師判讀與下一步建議。' },
        ],
        faq: [
          { q: '會碰到我們公司的資料或原始碼嗎？', a: '不會。題目全部使用虛構資料。演練過程不需要、也不接受公司的原始碼、資料庫結構、個資、帳號密碼或金鑰。' },
          { q: '這跟一般的 AI 課有什麼不同？', a: '一般課程教工具怎麼用。實戰場讓學員在有限時間裡把一道題從需求做到驗收，留下可以核對的紀錄。主管看到的是每個人實際怎麼做，不是課後問卷分數。' },
          { q: '學員需要什麼環境？', a: '一台能上網的筆電、瀏覽器、git，以及學員自己的 Codex 或 Claude Code。AI 產品經理用瀏覽器即可，不需要安裝。' },
          { q: '有公開價格嗎？', a: '沒有價目表。單場實戰與系列實戰都依需求報價。先預約 30 分鐘說明。' },
        ],
      },
      en: {
        name: 'Twouring Drill',
        tagline: 'See whether your team can actually ship with AI',
        desc: 'Each engineer draws a brief, elicits requirements from a demanding AI product manager, builds with their own Codex or Claude, and submits evidence for acceptance. You get a report: what each person asked, how far they got, and where they got stuck.',
        features: ['Draw a brief, elicit requirements, build, and submit for acceptance — with a full record', 'A performance report for the manager at the end', 'All briefs use fictional data', 'Single session or a series, quoted per engagement'],
        price: 'Quoted per engagement',
        appCta: 'Visit Twouring Drill',
        lead: 'You bought AI tools and still cannot say whether the team uses them well. Drill puts each person through one brief, from requirements to acceptance, in limited time. Managers see what people actually did — not a post-class survey score.',
        who: ['IT, hospital information, or AI-centre teams with 5–30 engineers', 'Managers rolling out Codex or Claude Code who need to know who can actually use it', 'SI and software firms training new engineers to ask before they code'],
        steps: [
          { t: 'Draw a brief', d: 'Each person draws one brief. It comes with fictional data and deliberately fuzzy requirements, like real work.' },
          { t: 'Ask the AI product manager', d: 'The AI product manager only answers what is asked and does not volunteer the spec. Boundaries and definitions become recorded decisions.' },
          { t: 'Build with your own AI tools and submit', d: 'People write code with Codex or Claude Code and prove the result against the brief. Misses are sent back.' },
          { t: 'The manager gets a report', d: 'Questions asked, requirements elicited, decisions, acceptance passes, plus the instructor’s reading and next steps.' },
        ],
        faq: [
          { q: 'Will you touch our source code or data?', a: 'No. All briefs use fictional data. We do not need or accept your source code, database schema, personal data, passwords or keys.' },
          { q: 'How is this different from an AI course?', a: 'A course teaches the tools. Drill makes people take one brief from requirements to acceptance in limited time and leaves a record you can check. You see what each person actually did, not a survey score.' },
          { q: 'What do participants need?', a: 'A laptop with internet, a browser, git, and their own Codex or Claude Code. The AI product manager runs in the browser; nothing extra to install.' },
          { q: 'Is there a public price list?', a: 'No. Single sessions and series are quoted per engagement. Start with a 30-minute briefing.' },
        ],
      },
      ja: {
        name: 'Twouring Drill（遊遊實戰場）',
        tagline: 'AIで開発できるかどうかを、実際にやらせてみる',
        desc: 'エンジニアが題を1問引き、厳しいAIプロダクトマネージャーに要件を聞き出し、自分の Codex や Claude で実装し、結果を持って検収します。終了後、誰が何を聞き、どこまででき、どこで詰まったかのレポートが届きます。',
        features: ['題を引き、要件を聞き、実装し、検収する。過程はすべて記録', '終了後、管理者向けの成果レポートを納品', '題はすべて架空データ', '1回または連続開催。いずれもお見積り'],
        price: 'ご相談のうえお見積り',
        appCta: '遊遊實戰場へ',
        lead: 'AIツールを入れても、チームが使いこなせているか言えません。實戰場は限られた時間で、題を1問、要件から検収までやらせます。管理者が見るのは事後アンケートではなく、各自が実際にやった記録です。',
        who: ['エンジニアが5〜30人の企業IT、病院情報部門、AIセンター', 'Codex や Claude Code を入れるが、誰が使えるか分からない管理者', '新人が「まず要件を聞いてから書く」ことを学ぶSI・ソフトウェア会社'],
        steps: [
          { t: '題を引く', d: '各自が1問引きます。架空データ付きで、要件はわざと曖昧です。実業務と同じです。' },
          { t: 'AIプロダクトマネージャーに聞く', d: '聞かれたことだけ答え、仕様は自分からは出しません。境界と定義は意思決定として記録します。' },
          { t: '自分のAIツールで実装し、検収へ', d: 'Codex または Claude Code で実装し、実際の出力で要件を証明します。' },
          { t: '管理者にレポートが届く', d: '質問数、要件数、意思決定数、検収通過数、講師の所見と次の一手。' },
        ],
        faq: [
          { q: '自社のソースコードやデータに触れますか？', a: '触れません。題はすべて架空データです。ソースコード、データベース構造、個人情報、パスワード、鍵は不要で、受け取りもしません。' },
          { q: '普通のAI研修と何が違いますか？', a: '研修はツールの使い方を教えます。實戰場は限られた時間で、題を1問、要件から検収までやらせ、照合できる記録を残します。管理者が見るのはアンケート点ではなく、各自の実作業です。' },
          { q: '受講者に必要な環境は？', a: 'ネットに繋がるノートPC、ブラウザ、git、本人の Codex または Claude Code。AIプロダクトマネージャーはブラウザで使え、インストールは不要です。' },
          { q: '公開料金はありますか？', a: 'ありません。1回開催も連続開催も、ご相談のうえお見積りです。まず30分の説明をご予約ください。' },
        ],
      },
    },
  },
];

export const productBySlug = (slug: ProductSlug) => products.find((p) => p.slug === slug)!;

export const productLabels: Record<Lang, { group: string; overview: string; groupLead: string; more: string }> = {
  zh: { group: '自有產品', overview: '全部產品', groupLead: '遊遊自己開發、維運的軟體與服務。', more: '了解產品' },
  en: { group: 'Our products', overview: 'All products', groupLead: 'Software and services Twouring builds and runs itself.', more: 'Learn more' },
  ja: { group: '自社プロダクト', overview: 'プロダクト一覧', groupLead: 'Twouring が自社で開発・運用するソフトウェアとサービス。', more: '詳しく見る' },
};

/** 短網址公開建立 API（console）；可用 PUBLIC_LINKS_ENDPOINT 覆寫。 */
export const LINKS_ENDPOINT: string = import.meta.env.PUBLIC_LINKS_ENDPOINT ?? 'https://console.twouring.com/api/public/links';
