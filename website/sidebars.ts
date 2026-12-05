import type { SidebarsConfig } from '@docusaurus/plugin-content-docs'

// Non-collapsible level-1 categories render as small uppercase section labels (src/css/custom.css).
// Every id must match a file under docs/; the build fails on a missing one.
const sidebars: SidebarsConfig = {
  docs: [
    'intro',
    {
      type: 'category',
      label: 'Get started',
      collapsible: false,
      items: ['getting-started/installation', 'getting-started/quick-start'],
    },
    {
      type: 'category',
      label: 'Guides',
      collapsible: false,
      items: [
        'guides/power-state',
        'guides/device-details',
        'guides/platform-differences',
        'guides/privacy',
        'guides/troubleshooting',
      ],
    },
    {
      type: 'category',
      label: 'API reference',
      collapsible: false,
      items: ['api/device-info', 'api/types'],
    },
    {
      type: 'category',
      label: 'Resources',
      collapsible: false,
      items: ['resources/example-app', 'resources/contributing', 'resources/changelog'],
    },
  ],
}

export default sidebars
