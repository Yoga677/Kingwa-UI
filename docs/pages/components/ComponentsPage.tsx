import { ArrowRight, Component } from 'lucide-react'

import { componentLinks } from '../../app/navigation'

interface ComponentsPageProps {
  onNavigate: (path: string) => void
}

export function ComponentsPage({ onNavigate }: ComponentsPageProps) {
  return (
    <div className="page content-page">
      <div className="breadcrumbs">Documentation / Components</div>

      <span className="eyebrow">COMPONENT LIBRARY</span>

      <h1>Components</h1>

      <p className="page-description">Explore reusable components and their usage.</p>

      <div className="component-grid component-list">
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
    </div>
  )
}
