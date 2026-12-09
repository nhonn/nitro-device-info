// @ts-check
import starlight from '@astrojs/starlight'
import { defineConfig } from 'astro/config'
import starlightLinksValidator from 'starlight-links-validator'

const repo = 'https://github.com/nhonn/nitro-device-info'
const npm = 'https://www.npmjs.com/package/nitro-device-info'

export default defineConfig({
  site: 'https://nitro-device-info.otterspark.xyz',
  // Emit docs/page.html for /docs/page (wrangler.jsonc html_handling); links carry no .html.
  trailingSlash: 'never',
  build: { format: 'preserve' },
  integrations: [
    starlight({
      title: 'nitro-device-info',
      description:
        'Device, app, power and memory information for NitroUI apps, built with Nitro 1.0.',
      logo: { src: './src/assets/logo.svg' },
      favicon: '/img/logo.svg',
      social: [
        { icon: 'npm', label: 'npm', href: npm },
        { icon: 'github', label: 'GitHub', href: repo },
      ],
      editLink: { baseUrl: `${repo}/edit/master/website/` },
      customCss: ['@fontsource-variable/dm-sans', './src/styles/custom.css'],
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
      // The MiniMax design has no dark palette: the site is light only and has no theme switch.
      components: {
        Banner: './src/components/Banner.astro',
        Footer: './src/components/Footer.astro',
        SocialIcons: './src/components/SocialIcons.astro',
        ThemeProvider: './src/components/ThemeProvider.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
      },
      // Non-collapsed groups render as small uppercase section labels (src/styles/custom.css).
      sidebar: [
        { label: 'Overview', slug: 'docs' },
        {
          label: 'Get started',
          items: ['docs/getting-started/installation', 'docs/getting-started/quick-start'],
        },
        {
          label: 'Guides',
          items: [
            'docs/guides/power-state',
            'docs/guides/device-details',
            'docs/guides/platform-differences',
            'docs/guides/privacy',
            'docs/guides/troubleshooting',
          ],
        },
        { label: 'API reference', items: ['docs/api/device-info', 'docs/api/types'] },
        {
          label: 'Resources',
          items: [
            'docs/resources/example-app',
            'docs/resources/contributing',
            'docs/resources/changelog',
          ],
        },
      ],
      plugins: [starlightLinksValidator()],
    }),
  ],
})
