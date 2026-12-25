import {
  ArrowRight,
  BookOpen,
  Check,
  Component,
  Copy,
  Palette,
  Sparkles,
} from 'lucide-react'
import { useState, type ReactNode } from 'react'

//  import { Button } from '../../components/Button';
import { componentLinks } from '../../app/navigation'

interface HomePageProps {
  onNavigate: (path: string) => void
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [copied, setCopied] = useState(false)

  async function copyInstallCommand() {
    try {
      await navigator.clipboard.writeText('pnpm add @workspace/ui @workspace/tokens')

      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="page home-page">
      <div className="hero">
        <div className="eyebrow">
          <Sparkles size={14} />A thoughtful React component system
        </div>

        <h1>
          Build better interfaces.
          <span> One component at a time.</span>
        </h1>

        <p className="hero-description">
          A reusable React UI library built around consistent design tokens, accessible
          components and flexible themes.
        </p>

        <div className="hero-actions">
          {/* <Button size="lg" onClick={() => onNavigate('/docs/installation')}>
            Get started <ArrowRight size={16} />
          </Button>

          <Button size="lg" variant="secondary" onClick={() => onNavigate('/components')}>
            Explore components
          </Button> */}
        </div>

        <div className="install-command">
          <code>pnpm add @workspace/ui @workspace/tokens</code>

          <button
            className="icon-button copy-button"
            onClick={copyInstallCommand}
            aria-label="Copy installation command"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
          </button>

          {copied && <span className="copy-feedback">Copied!</span>}
        </div>
      </div>

      <section className="feature-section">
        <div className="section-heading">
          <span className="eyebrow">DESIGNED FOR BUILDERS</span>
          <h2>Everything works together.</h2>
          <p>One consistent foundation for your entire interface.</p>
        </div>

        <div className="feature-grid">
          <FeatureCard
            icon={<Component size={20} />}
            title="Reusable components"
            description="Build interfaces using composable React components with clear, consistent APIs."
          />

          <FeatureCard
            icon={<Palette size={20} />}
            title="Flexible theming"
            description="Switch appearance modes and color presets using shared design tokens."
          />

          <FeatureCard
            icon={<BookOpen size={20} />}
            title="Developer friendly"
            description="Explore examples, component APIs and practical implementation guides."
          />
        </div>
      </section>

      <section className="component-section">
        <div className="section-heading section-heading-row">
          <div>
            <span className="eyebrow">COMPONENT LIBRARY</span>
            <h2>Start with the essentials.</h2>
          </div>

          <button className="text-link" onClick={() => onNavigate('/components')}>
            View all <ArrowRight size={15} />
          </button>
        </div>

        <div className="component-grid">
          {componentLinks.map((item) => (
            <button
              className="component-card"
              key={item.path}
              onClick={() => onNavigate(item.path)}
            >
              <span className="component-card-icon">
                <Component size={19} />
              </span>

              <strong>{item.title}</strong>
              <span>{item.description}</span>

              <ArrowRight className="component-card-arrow" size={16} />
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}

interface FeatureCardProps {
  icon: ReactNode
  title: string
  description: string
}

function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <article className="feature-card">
      <span className="feature-icon">{icon}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}
