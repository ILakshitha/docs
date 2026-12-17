import { defineConfig } from 'vitepress'

// Served at docs.degenview.app, so base is root.
const SITE = 'https://docs.degenview.app'
// The same 1200x630 card degenview.app and flatpak.degenview.app share.
const CARD = `${SITE}/og.png`

export default defineConfig({
  base: '/',
  title: 'DegenView Docs',
  description: 'User guide for DegenView — a cross-platform market dashboard.',
  cleanUrls: true,
  lastUpdated: true,
  // The marketing site (degenview.app) defaults to dark, so the docs do too.
  appearance: 'dark',
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico', sizes: '48x48' }],
    ['link', { rel: 'icon', href: '/icon-192.png', type: 'image/png', sizes: '192x192' }],
    ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }],
    ['meta', { name: 'theme-color', content: '#04050a' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'DegenView Docs' }],
    ['meta', { property: 'og:image', content: CARD }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { property: 'og:image:alt', content: 'DegenView: free, open source TradingView alternative' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: CARD }],
  ],
  // What a shared link says is the page's own title, description and address.
  transformHead({ pageData, title, description }) {
    const path = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    return [
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:url', content: `${SITE}/${path}` }],
    ]
  },
  markdown: {
    // Show `{{close}}` in inline code as written; Vue would otherwise replace it with nothing.
    config(md) {
      const inlineCode = md.renderer.rules.code_inline!
      md.renderer.rules.code_inline = (tokens, index, ...rest) => {
        tokens[index].attrSet('v-pre', '')
        return inlineCode(tokens, index, ...rest)
      }
    },
  },

  themeConfig: {
    siteTitle: 'DegenView',
    // Decorative: the title beside it names the site.
    logo: { light: '/logo-light.svg', dark: '/logo-dark.svg', alt: '' },
    // Only the marketing header's two actions (the GitHub, Reddit, Discord and X icons are the social links below).
    nav: [
      { text: 'Support', link: 'https://degenview.app/support/', noIcon: true },
      { text: 'Download', link: 'https://degenview.app/download/', noIcon: true },
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/degenview/degenview' },
      { icon: 'reddit', link: 'https://www.reddit.com/r/degenview/' },
      { icon: 'discord', link: 'https://discord.gg/ANVqhRxGFt' },
      { icon: 'x', link: 'https://x.com/degenview_app' },
    ],
    sidebar: [
      {
        text: 'Getting started',
        items: [
          { text: 'Introduction', link: '/getting-started/introduction' },
          { text: 'Installation', link: '/getting-started/installation' },
          { text: 'Setup Assistant', link: '/getting-started/setup-assistant' },
          { text: 'A quick tour', link: '/getting-started/quick-tour' },
        ],
      },
      {
        text: 'Markets & data',
        items: [
          { text: 'Adding charts', link: '/markets/adding-charts' },
          { text: 'Changing a chart\'s symbol', link: '/markets/symbol-search' },
          { text: 'Formula charts', link: '/markets/formulas' },
          { text: 'Watchlists', link: '/markets/watchlists' },
          { text: 'US stock events & financials', link: '/markets/us-stocks' },
          { text: 'Forex, metals & index CFDs', link: '/markets/forex' },
          { text: 'Data sources & API keys', link: '/markets/data-sources' },
          { text: 'Your own data', link: '/markets/your-own-data' },
          { text: 'Send data from your programs', link: '/markets/push-data' },
          { text: 'MetaTrader 5 prices', link: '/markets/metatrader' },
        ],
      },
      {
        text: 'Charts',
        items: [
          { text: 'Charts & navigation', link: '/charts/charts' },
          { text: 'Chart types', link: '/charts/chart-types' },
          { text: 'Indicators', link: '/charts/indicators' },
          { text: 'Price scale', link: '/charts/price-scale' },
          { text: 'Comparing markets', link: '/charts/compare' },
          { text: 'Chart settings & templates', link: '/charts/settings-templates' },
          { text: 'Linked charts', link: '/charts/linked-charts' },
          { text: 'Snapshots', link: '/charts/snapshots' },
          { text: 'Liquidations & taker flow', link: '/charts/liquidations-taker-flow' },
          { text: 'Order book', link: '/charts/order-book' },
        ],
      },
      {
        text: 'Drawing tools',
        items: [
          { text: 'Drawing basics', link: '/drawings/overview' },
          { text: 'Organizing drawings', link: '/drawings/object-tree' },
          { text: 'Lines, Fibonacci & Gann', link: '/drawings/lines-fibonacci' },
          { text: 'Patterns, forecasting & measuring', link: '/drawings/patterns-forecasting' },
          { text: 'Text, notes & images', link: '/drawings/text-notes' },
        ],
      },
      {
        text: 'Pine Studio',
        items: [
          { text: 'Overview', link: '/pine/overview' },
          { text: 'Writing scripts', link: '/pine/writing-scripts' },
          { text: 'Using scripts on charts', link: '/pine/using-scripts' },
          { text: 'Libraries', link: '/pine/libraries' },
          { text: 'Strategy reports', link: '/pine/strategy-reports' },
          { text: 'Debugger & profiler', link: '/pine/debugger-profiler' },
          { text: 'AI assistant', link: '/pine/ai-assistant' },
          { text: 'What Pine supports', link: '/pine/language' },
        ],
      },
      {
        text: 'Portfolio',
        items: [
          { text: 'Overview & holdings', link: '/portfolio/overview' },
          { text: 'Transactions & imports', link: '/portfolio/transactions' },
          { text: 'Statistics & currencies', link: '/portfolio/statistics' },
        ],
      },
      {
        text: 'Alerts',
        items: [
          { text: 'Price alerts', link: '/alerts/price-alerts' },
          { text: 'Script alerts', link: '/alerts/script-alerts' },
          { text: 'Alerts center', link: '/alerts/alerts-center' },
          { text: 'Delivery & webhooks', link: '/alerts/delivery' },
        ],
      },
      {
        text: 'Trading & replay',
        items: [
          { text: 'Paper trading', link: '/trading/paper-trading' },
          { text: 'Live trading', link: '/trading/live-trading' },
          { text: 'Historical replay', link: '/trading/replay' },
        ],
      },
      {
        text: 'Workspace',
        items: [
          { text: 'Tabs & windows', link: '/workspace/tabs-windows' },
          { text: 'Layouts', link: '/workspace/layouts' },
          { text: 'Appearance & themes', link: '/workspace/appearance' },
          { text: 'Language', link: '/workspace/language' },
        ],
      },
      {
        text: 'MCP server',
        items: [
          { text: 'Setup', link: '/mcp/setup' },
          { text: 'Permissions & approvals', link: '/mcp/permissions' },
        ],
      },
      {
        text: 'Settings & updates',
        items: [
          { text: 'Settings reference', link: '/settings/reference' },
          { text: 'Network, proxy & DNS', link: '/settings/network' },
          { text: 'iCloud Sync', link: '/settings/icloud-sync' },
          { text: 'Updates', link: '/settings/updates' },
        ],
      },
      {
        text: 'Reference',
        items: [
          { text: 'Keyboard shortcuts', link: '/reference/shortcuts' },
          { text: 'Platform differences', link: '/reference/platforms' },
          { text: 'Troubleshooting', link: '/reference/troubleshooting' },
        ],
      },
    ],
    search: {
      provider: 'local',
    },
    footer: {
      message:
        '<strong>DegenView</strong> user documentation · <a href="https://degenview.app/">degenview.app</a> · <a href="https://degenview.app/privacy-policy/">Privacy policy</a>' +
        '<span class="dv-legal">Pine Script and TradingView are trademarks of TradingView, Inc. DegenView is not affiliated with or endorsed by TradingView or any listed data provider. Not financial advice.</span>',
      copyright: '© 2026 Nico Oelgart, GPL-3.0-only.',
    },
    outline: {
      label: 'On this page',
      level: [2, 3],
    },
    docFooter: {
      prev: 'Previous',
      next: 'Next',
    },
  },
})
