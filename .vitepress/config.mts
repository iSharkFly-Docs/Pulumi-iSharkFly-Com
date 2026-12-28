import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import footnote from 'markdown-it-footnote';
import { defineConfig, type DefaultTheme } from 'vitepress';
import sidebarJson from './sidebar.json' with { type: 'json' };
import sidebarEnJson from './sidebar.en.json' with { type: 'json' };
import sidebarDevJson from './sidebar.developer.json' with { type: 'json' };

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.join(rootDir, 'docs');

// 开发者文档侧边栏：由 scripts/sync_developer_docs.mjs 生成，不要手工修改。
const sidebarDev = sidebarDevJson as Record<'/developer/' | '/en/developer/', DefaultTheme.SidebarItem[]>;
// 中文侧边栏：迁移时由 Hugo 的菜单和权重生成，之后手工维护。
const sidebar = sidebarJson as DefaultTheme.SidebarMulti;
// 英文侧边栏：由 scripts/sync_en_from_upstream.py 根据 Pulumi 官方文档生成，不要手工修改。
const sidebarEn = sidebarEnJson as DefaultTheme.SidebarMulti;

const EN_PREFIX = '/en';

const SITE_URL = 'https://pulumi.isharkfly.com/';
const FORUM_URL = 'https://www.isharkfly.com';
const REPO_URL = 'https://src.sharkdat.com/iSharkFly-Docs/Pulumi';

// iSharkFly links shown as a dropdown at the end of the nav bar.
function isharkflyNav(zh: boolean): DefaultTheme.NavItem {
  return {
    text: 'iSharkFly',
    items: [
      { text: zh ? 'iSharkFly' : 'iSharkFly', link: FORUM_URL },
      { text: zh ? '文档导航' : 'Docs Portal', link: 'https://docs.isharkfly.com/' },
      { text: zh ? '本站源码' : 'Source Code', link: REPO_URL },
    ],
  };
}

const zhThemeText: DefaultTheme.Config = {
  outline: { level: [2, 3], label: '本页目录' },
  docFooter: { prev: '上一页', next: '下一页' },
  darkModeSwitchLabel: '外观',
  lightModeSwitchTitle: '切换到浅色模式',
  darkModeSwitchTitle: '切换到深色模式',
  sidebarMenuLabel: '菜单',
  returnToTopLabel: '回到顶部',
  langMenuLabel: '切换语言',
  skipToContentLabel: '跳到正文',
  notFound: {
    title: '页面未找到',
    quote: '你要找的页面不存在，或者已经被移动。',
    linkLabel: '返回首页',
    linkText: '返回首页',
  },
  footer: {
    message: '文档内容翻译自 Pulumi 官方文档。',
    copyright: `版权所有 © 2021-${new Date().getFullYear()} iSharkFly.com`,
  },
};

const zhSearchText = {
  button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
  modal: {
    displayDetails: '显示详细列表',
    resetButtonTitle: '清除查询',
    backButtonTitle: '关闭搜索',
    noResultsText: '没有找到结果',
    footer: {
      selectText: '选择',
      selectKeyAriaLabel: '回车',
      navigateText: '切换',
      navigateUpKeyAriaLabel: '向上',
      navigateDownKeyAriaLabel: '向下',
      closeText: '关闭',
      closeKeyAriaLabel: 'Esc',
    },
  },
};

const enThemeText: DefaultTheme.Config = {
  outline: { level: [2, 3], label: 'On this page' },
  footer: {
    message: 'Content from the official Pulumi documentation (github.com/pulumi/docs).',
    copyright: `Copyright © 2021-${new Date().getFullYear()} iSharkFly.com`,
  },
};

// 列出某个目录下的 .md 页面（相对路径）；根目录下跳过 en、public。
function listPages(dir: string, rel = ''): string[] {
  if (!fs.existsSync(dir))
    return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const entryRel = rel + entry.name;
    if (entry.isDirectory()) {
      if (!rel && ['en', 'public'].includes(entry.name))
        return [];
      return listPages(path.join(dir, entry.name), `${entryRel}/`);
    }
    return entry.name.endsWith('.md') ? [entryRel] : [];
  });
}

const pagesByLanguage = {
  zh: listPages(srcDir),
  en: listPages(path.join(srcDir, 'en')),
};

// https://vitepress.dev/reference/site-config
export default defineConfig({
  srcDir: 'docs',
  lang: 'zh-CN',
  title: 'Pulumi 中文文档',
  description: 'Pulumi 基础设施即代码（IaC）中文文档和博客',
  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      title: 'Pulumi 中文文档',
      description: 'Pulumi 基础设施即代码（IaC）中文文档和博客',
      themeConfig: {
        ...zhThemeText,
        nav: [
          { text: '主页', link: '/' },
          { text: '文档', link: '/docs/', activeMatch: '^/docs/' },
          { text: '博客', link: '/blog/', activeMatch: '^/blog/' },
          { text: '开发者文档', link: '/developer/', activeMatch: '^/developer/' },
          isharkflyNav(true),
        ],
        sidebar: { ...sidebar, '/developer/': sidebarDev['/developer/'] },
      },
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: `${EN_PREFIX}/`,
      title: 'Pulumi Docs',
      description: 'Pulumi Infrastructure as Code (IaC) docs and blog',
      themeConfig: {
        ...enThemeText,
        nav: [
          { text: 'Home', link: `${EN_PREFIX}/` },
          { text: 'Docs', link: `${EN_PREFIX}/docs/`, activeMatch: '^/en/docs/' },
          { text: 'Blog', link: `${EN_PREFIX}/blog/`, activeMatch: '^/en/blog/' },
          { text: 'Developer Docs', link: `${EN_PREFIX}/developer/`, activeMatch: '^/en/developer/' },
          isharkflyNav(false),
        ],
        sidebar: { ...sidebarEn, '/en/developer/': sidebarDev['/en/developer/'] },
      },
    },
  },
  cleanUrls: true,
  lastUpdated: false,
  ignoreDeadLinks: true,
  sitemap: {
    hostname: SITE_URL,
  },
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    // Google Tag Manager
    ['script', {}, `(function (w, d, s, l, i) {
        w[l] = w[l] || [];
        w[l].push({
            'gtm.start':
                new Date().getTime(), event: 'gtm.js'
        });
        var f = d.getElementsByTagName(s)[0],
            j = d.createElement(s), dl = l != 'dataLayer' ? '&l=' + l : '';
        j.async = true;
        j.src =
            'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
        f.parentNode.insertBefore(j, f);
    })(window, document, 'script', 'dataLayer', 'GTM-W3NL9V');`],
    // End Google Tag Manager
    // Matomo Tag Manager
    ['script', {}, `var _mtm = window._mtm = window._mtm || [];
    _mtm.push({'mtm.startTime': (new Date().getTime()), 'event': 'mtm.Start'});
    (function() {
      var d=document, g=d.createElement('script'), s=d.getElementsByTagName('script')[0];
      g.async=true; g.src='https://analytics.sharkdat.com/js/container_yMtZdGlf.js'; s.parentNode.insertBefore(g,s);
    })();`],
    // End Matomo Tag Manager
    // Google AdSense
    ['script', {
      async: '',
      src: 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4797644559430915',
      crossorigin: 'anonymous',
    }],
  ],
  markdown: {
    theme: { light: 'github-light', dark: 'github-dark' },
    config(md) {
      md.use(footnote);
      // ```mermaid 代码块交给 Mermaid 组件渲染。
      const fence = md.renderer.rules.fence!;
      md.renderer.rules.fence = (tokens, idx, ...rest) => tokens[idx].info.trim() === 'mermaid'
        ? `<Mermaid code="${encodeURIComponent(tokens[idx].content)}" />`
        : fence(tokens, idx, ...rest);
    },
  },
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: '/logos/brand/pulumi-mark-purple.svg',
    search: {
      provider: 'local',
      options: {
        locales: {
          root: { translations: zhSearchText },
        },
      },
    },
    socialLinks: [
      { icon: 'git', link: `${REPO_URL}.git` },
    ],
    editLink: undefined,
    languageSwitcher: {
      enPrefix: EN_PREFIX,
      pages: pagesByLanguage,
    },
  } as DefaultTheme.Config,
  vite: {
    build: { chunkSizeWarningLimit: 4096 },
    resolve: {
      // 用自定义的语言切换组件替换默认主题的翻译菜单（与 Docs-iSharkFly-Com 一致）：
      // 对应语言没有当前页面时跳到该语言首页，而不是 404。
      // VitePress 2.0.0-alpha.21 起两个组件合并为 VPNavTranslations；旧的两条保留，兼容 alpha.17。
      alias: [
        {
          find: /^.*\/VPNavTranslations\.vue$/,
          replacement: fileURLToPath(new URL('./theme/components/NavTranslationsLanguageSwitcher.vue', import.meta.url)),
        },
        {
          find: /^.*\/VPNavBarTranslations\.vue$/,
          replacement: fileURLToPath(new URL('./theme/components/NavBarLanguageSwitcher.vue', import.meta.url)),
        },
        {
          find: /^.*\/VPNavScreenTranslations\.vue$/,
          replacement: fileURLToPath(new URL('./theme/components/NavScreenLanguageSwitcher.vue', import.meta.url)),
        },
      ],
    },
  },
});
