// Marketing homepage in the MiniMax layout: hero, vibrant product matrix, white feature tiles,
// tabbed code showcase, stats strip, coral promo card. Every claim is backed by the package README,
// packages/nitro-device-info/src or the native sources.
import { useState, type ReactNode } from 'react'
import { clsx } from 'clsx'
import Link from '@docusaurus/Link'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import CodeBlock from '@theme/CodeBlock'
import Layout from '@theme/Layout'

import styles from './index.module.css'

const installCommand = 'bun add nitro-device-info'

function CopyIcon({ copied }: { copied: boolean }) {
  return copied ? (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path
        d="M5 12.5l4.5 4.5L19 7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <rect
        x="8"
        y="8"
        width="12"
        height="12"
        rx="2.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  )
}

function InstallPill() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    await navigator.clipboard.writeText(installCommand)
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }
  return (
    <div className={styles.install}>
      <span className={styles.installPrompt}>$</span>
      <code>{installCommand}</code>
      <button
        type="button"
        className={styles.iconButton}
        onClick={copy}
        aria-label="Copy install command"
      >
        <CopyIcon copied={copied} />
      </button>
    </div>
  )
}

function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.heroMeta}>
        <span className={styles.badgeNew}>0.1.1</span>
        <span>NitroUI · Nitro 1.0 · Swift and Kotlin</span>
      </div>
      {/* 80px display, -2px tracking: keep it to two short lines. */}
      <h1 className={styles.heroTitle}>
        Know the device,
        <br />
        skip the prompts.
      </h1>
      <p className={styles.heroSubtitle}>
        Device, app, power and memory information for NitroUI apps. Nothing it reads needs a runtime
        permission, a manifest permission or an iOS privacy manifest reason.
      </p>
      <div className={styles.heroActions}>
        <Link className={styles.buttonPrimary} to="/docs/getting-started/quick-start">
          Get started
        </Link>
        <Link className={styles.buttonSecondary} to="/docs/api/device-info">
          API reference
        </Link>
      </div>
      <InstallPill />
    </header>
  )
}

interface ProductCard {
  tone: 'coral' | 'blue' | 'magenta' | 'dark'
  eyebrow: string
  /** Short: ~16 characters per line at 32px in a 280px card. Long identifiers go in the eyebrow. */
  title: string
  tagline: string
  to: string
  /** Big 44px mark at the card bottom: a short word or number such as "iOS 16+". */
  mark: string
}

const products: ProductCard[] = [
  {
    tone: 'coral',
    eyebrow: 'getDeviceDetails()',
    title: 'Device and app',
    tagline: 'Model, OS, app version, notch, emulator and root flags. Read once, cached.',
    to: '/docs/guides/device-details',
    mark: '26 fields',
  },
  {
    tone: 'blue',
    eyebrow: 'getPowerState()',
    title: 'Battery and power',
    tagline: 'Level, charging state and Low Power Mode, with a listener that fires on change.',
    to: '/docs/guides/power-state',
    mark: 'Live',
  },
  {
    tone: 'magenta',
    eyebrow: 'getUsedMemory()',
    title: 'Memory',
    tagline: 'The footprint on iOS, the proportional set size on Android, plus physical memory.',
    to: '/docs/api/device-info#getusedmemory',
    mark: 'Bytes',
  },
  {
    tone: 'dark',
    eyebrow: 'No permissions',
    title: 'Privacy first',
    tagline: 'No prompt, no manifest permission, no required reason API declaration.',
    to: '/docs/guides/privacy',
    mark: '0 prompts',
  },
]

function ProductMatrix() {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>One object, four areas</h2>
        <p className={styles.sectionSubtitle}>
          DeviceInfo exposes static methods only: nothing to construct, nothing to initialize.
        </p>
      </div>
      <div className={styles.productMatrix}>
        {products.map((product) => (
          <Link
            key={product.title}
            to={product.to}
            className={clsx(styles.productCard, styles[product.tone])}
          >
            <span className={styles.cardEyebrow}>{product.eyebrow}</span>
            <h3 className={styles.cardTitle}>{product.title}</h3>
            <p className={styles.cardTagline}>{product.tagline}</p>
            <div className={styles.cardMark}>
              <span className={styles.cardMarkText}>{product.mark}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

const iconProps = {
  viewBox: '0 0 24 24',
  width: 28,
  height: 28,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

/** Line icons for feature tiles; pick per feature. */
const icons = {
  user: (
    <svg {...iconProps}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5" />
    </svg>
  ),
  lock: (
    <svg {...iconProps}>
      <rect x="4" y="10" width="16" height="10" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
  ),
  server: (
    <svg {...iconProps}>
      <rect x="3" y="4" width="18" height="7" rx="2" />
      <rect x="3" y="13" width="18" height="7" rx="2" />
      <path d="M7 7.5h.01M7 16.5h.01" />
    </svg>
  ),
  refresh: (
    <svg {...iconProps}>
      <path d="M20 12a8 8 0 1 1-2.3-5.6" />
      <path d="M20 4v4h-4" />
    </svg>
  ),
  shield: (
    <svg {...iconProps}>
      <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  ),
  warning: (
    <svg {...iconProps}>
      <path d="M12 3l9.5 17h-19z" />
      <path d="M12 10v4M12 17.5h.01" />
    </svg>
  ),
  minus: (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12h8" />
    </svg>
  ),
  pill: (
    <svg {...iconProps}>
      <rect x="3" y="8" width="18" height="8" rx="4" />
      <path d="M8 12h8" />
    </svg>
  ),
}

interface Feature {
  title: string
  description: string
  to: string
  icon: keyof typeof icons
}

// 4 or 8 tiles: the grid is 4 columns on desktop, 2 on tablet, 1 on phones.
const features: Feature[] = [
  {
    title: 'Synchronous reads',
    description: 'Ten of twelve methods return directly through Nitro, with no bridge round trip.',
    to: '/docs/api/device-info',
    icon: 'server',
  },
  {
    title: 'Async where it blocks',
    description: 'Location services and the user agent resolve promises off the main thread.',
    to: '/docs/api/device-info#getuseragent',
    icon: 'pill',
  },
  {
    title: 'Marketing names',
    description: 'iOS maps machine names such as iPhone17,1 to iPhone 16 Pro and a release year.',
    to: '/docs/guides/device-details#model-name',
    icon: 'user',
  },
  {
    title: 'Observe only when asked',
    description: 'The power observer starts with the first listener and stops with the last.',
    to: '/docs/guides/power-state#what-it-costs',
    icon: 'refresh',
  },
  {
    title: 'Emulator and root flags',
    description: 'Heuristics for jailbreaks, root and emulators, false on simulator images.',
    to: '/docs/guides/device-details#emulator-and-root-flags',
    icon: 'shield',
  },
  {
    title: 'Vendor ID',
    description: 'identifierForVendor on iOS, ANDROID_ID on Android, with no permission.',
    to: '/docs/guides/privacy#identifiers',
    icon: 'lock',
  },
  {
    title: 'Device type',
    description: 'Phone, tablet, TV or desktop, including iPhone apps running on a Mac.',
    to: '/docs/guides/device-details#device-type',
    icon: 'minus',
  },
  {
    title: 'Documented differences',
    description: 'The source of every field per platform, and which ones are absent.',
    to: '/docs/guides/platform-differences',
    icon: 'warning',
  },
]

function FeatureMatrix() {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Native where it counts</h2>
        <p className={styles.sectionSubtitle}>
          Swift and Kotlin implementations, verified by harness tests on a simulator and an emulator
          in CI.
        </p>
      </div>
      <div className={styles.featureGrid}>
        {features.map((feature) => (
          <Link key={feature.title} to={feature.to} className={styles.featureTile}>
            <div className={styles.featureIcon}>{icons[feature.icon]}</div>
            <h3 className={styles.featureTitle}>{feature.title}</h3>
            <p className={styles.featureDescription}>{feature.description}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}

// Keep lines under ~80 characters: the code pane is ~640px wide on desktop.
const samples = [
  {
    id: 'quick',
    label: 'Quick start',
    code: `import { DeviceInfo } from 'nitro-device-info'

const { modelName, systemName, systemVersion } =
  DeviceInfo.getDeviceDetails()
const { batteryLevel, batteryState } = DeviceInfo.getPowerState()
const usedBytes = DeviceInfo.getUsedMemory()`,
  },
  {
    id: 'listener',
    label: 'Power listener',
    code: `const [power, setPower] = useState(() => DeviceInfo.getPowerState())

useEffect(() => {
  const subscription =
    DeviceInfo.addOnPowerStateChangedListener(setPower)
  return () => subscription.remove()
}, [])`,
  },
  {
    id: 'async',
    label: 'Promises',
    code: `const locationOn = await DeviceInfo.isLocationEnabled()

try {
  // The first call loads the platform web view.
  const userAgent = await DeviceInfo.getUserAgent()
} catch (error) {
  // Rejects when the web view returns no user agent.
}`,
  },
]

function CodeShowcase() {
  const [active, setActive] = useState(samples[0].id)
  const sample = samples.find((s) => s.id === active) ?? samples[0]
  return (
    <section className={styles.section}>
      <div className={styles.showcase}>
        <div className={styles.showcaseText}>
          <h2 className={styles.sectionTitle}>Read, subscribe, await</h2>
          <p className={styles.sectionSubtitle}>
            Plain function calls for fixed values, one listener for power, promises for the two
            reads that may block.
          </p>
          <Link className={styles.buttonSecondary} to="/docs/guides/power-state">
            Read the guides
          </Link>
        </div>
        <div className={styles.showcaseCode}>
          <div className={styles.tabs} role="tablist">
            {samples.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={s.id === active}
                className={clsx(styles.tab, s.id === active && styles.tabActive)}
                onClick={() => setActive(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>
          <CodeBlock language="ts">{sample.code}</CodeBlock>
        </div>
      </div>
    </section>
  )
}

// Four countable facts (methods, error codes, platform minimums...). Count them from the source.
const stats = [
  { value: '12', label: 'Static methods' },
  { value: '26', label: 'DeviceDetails fields' },
  { value: '0', label: 'Permissions required' },
  { value: 'iOS 16+', label: 'Minimum iOS' },
]

function Stats() {
  return (
    <section className={styles.section}>
      <div className={styles.stats}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles.stat}>
            <div className={styles.statValue}>{stat.value}</div>
            <div className={styles.statLabel}>{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Promo() {
  return (
    <section className={styles.section}>
      <div className={styles.promo}>
        <div>
          <h2 className={styles.promoTitle}>Add it to your NitroUI app</h2>
          <p className={styles.promoText}>
            One package, one prepare step. Requires nitro-ui-renderer 0.3.0 or later.
          </p>
        </div>
        <Link className={styles.buttonTertiary} to="/docs/getting-started/installation">
          Start the setup
        </Link>
      </div>
    </section>
  )
}

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext()
  return (
    <Layout title="Device info for NitroUI" description={siteConfig.tagline}>
      <main className={styles.main}>
        <Hero />
        <ProductMatrix />
        <FeatureMatrix />
        <CodeShowcase />
        <Stats />
        <Promo />
      </main>
    </Layout>
  )
}
