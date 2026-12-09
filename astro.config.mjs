// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { sitemapXml } from './src/integrations/sitemap-xml.js';

// 正式對外網域。如改用 apex（https://twouring.com）只需改這一處。
const SITE = 'https://www.twouring.com';
const LASTMOD = '2026-11-05T00:00:00.000Z';

export default defineConfig({
  site: SITE,
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'zh',
    locales: ['zh', 'en', 'ja'],
    routing: {
      prefixDefaultLocale: false, // zh 在 root（/），en 在 /en/
    },
  },
  redirects: {
    // 舊 AI+遠距合併頁 → 企業 AI 導入
    '/services/ai-remote': '/services/ai-consulting',
    '/en/services/ai-remote': '/en/services/ai-consulting',
    '/ja/services/ai-remote': '/ja/services/ai-consulting',
    // 舊週報（搜尋仍可能指向）→ 洞察中心
    '/遊遊週報': '/insights',
    // 說明會只有中文版（受眾為台灣傳產）
    '/en/webinar': '/webinar',
    '/ja/webinar': '/webinar',
    // 愛馬仕價格頁移到產品底下（KEID 申請填的是舊網址，保留轉址）
    '/pricing': '/services/hermes/pricing',
    // 愛馬仕試用與訂閱使用繁體中文付款與服務條款
    '/en/services/hermes/trial': '/services/hermes/trial',
    '/ja/services/hermes/trial': '/services/hermes/trial',
    '/en/services/hermes/subscribe': '/services/hermes/subscribe',
    '/ja/services/hermes/subscribe': '/services/hermes/subscribe',
    // 注意：勿在此 redirect sitemap-*.xml（會建成目錄，擋住 @astrojs/sitemap 寫檔）
  },
  integrations: [
    sitemap({
      // 說明會只有中文版：/en、/ja 轉址頁不進 sitemap
      filter: (page) => !/\/(en|ja)\/webinar(\/|$)/.test(page),
      i18n: {
        defaultLocale: 'zh',
        locales: {
          zh: 'zh-Hant-TW',
          en: 'en',
          ja: 'ja',
        },
      },
      serialize(item) {
        item.lastmod = LASTMOD;
        return item;
      },
    }),
    // 必須在 @astrojs/sitemap 之後：產出 /sitemap.xml
    sitemapXml(),
  ],
});

