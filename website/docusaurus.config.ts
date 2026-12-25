import type * as Preset from '@docusaurus/preset-classic'
import type { Config } from '@docusaurus/types'
import { themes as prismThemes } from 'prism-react-renderer'

const repo = 'https://github.com/nhonn/nitro-device-info'
const npm = 'https://www.npmjs.com/package/nitro-device-info'

const config: Config = {
  title: 'nitro-device-info',
  tagline: 'Device, app, power and memory information for NitroUI apps, built with Nitro 1.0.',
  favicon: 'img/logo.svg',

  url: 'https://nitro-device-info.otterspark.xyz',
  baseUrl: '/', // '/<repo>/' only when served from a sub-path such as github.io/<repo>
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    hooks: { onBrokenMarkdownLinks: 'throw' },
  },

  future: {
    v4: true,
    // Everything `faster: true` enables, minus swcHtmlMinimizer: @swc/html's
    // native binding fails to load in Cloudflare Pages builds.
    faster: {
      swcJsLoader: true,
      swcJsMinimizer: true,
      swcHtmlMinimizer: false,
      lightningCssMinimizer: true,
      mdxCrossCompilerCache: true,
      rspackBundler: true,
      rspackPersistentCache: true,
      ssgWorkerThreads: true,
      gitEagerVcs: true,
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: `${repo}/tree/master/website/`,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // The MiniMax design has no dark palette; enable the switch only after adding dark tokens.
    colorMode: {
      defaultMode: 'light',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    // Black promo banner above the nav. Links are root-relative: include baseUrl if it is not '/'.
    announcementBar: {
      id: 'release-0-1-2',
      content:
        'nitro-device-info 0.1.2 supports NitroUI 0.6.1 without overrides. <a href="/docs/resources/changelog">Read the changelog</a>',
      isCloseable: true,
    },
    navbar: {
      title: 'nitro-device-info',
      logo: { alt: 'nitro-device-info', src: 'img/logo.svg' },
      items: [
        { type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Docs' },
        { to: '/docs/guides/power-state', position: 'left', label: 'Guides' },
        { to: '/docs/api/device-info', position: 'left', label: 'API' },
        { to: '/docs/resources/changelog', position: 'left', label: 'Changelog' },
        { href: npm, position: 'right', label: 'npm' },
        // `navbar-cta` renders as the black pill (src/css/custom.css).
        { href: repo, position: 'right', label: 'GitHub', className: 'navbar-cta' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Get started',
          items: [
            { label: 'Overview', to: '/docs' },
            { label: 'Installation', to: '/docs/getting-started/installation' },
            { label: 'Quick start', to: '/docs/getting-started/quick-start' },
          ],
        },
        {
          title: 'Reference',
          items: [
            { label: 'DeviceInfo', to: '/docs/api/device-info' },
            { label: 'Types', to: '/docs/api/types' },
            { label: 'Platform differences', to: '/docs/guides/platform-differences' },
          ],
        },
        {
          title: 'Project',
          items: [
            { label: 'GitHub', href: repo },
            { label: 'npm', href: npm },
            { label: 'Report an issue', href: `${repo}/issues/new/choose` },
          ],
        },
      ],
      copyright: `MIT License · Copyright © ${new Date().getFullYear()} Noah Nguyen · Part of <a href="https://oss.otterspark.xyz/">OtterSpark OSS</a>`,
    },
    prism: {
      theme: prismThemes.github,
      // Prism bundles markup, jsx, tsx, swift, kotlin, json, yaml...; bash and diff are not bundled.
      additionalLanguages: ['bash', 'diff'],
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 3,
    },
  } satisfies Preset.ThemeConfig,
}

export default config
