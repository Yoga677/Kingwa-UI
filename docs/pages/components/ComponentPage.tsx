import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import { ExampleSection } from '../../components/documentation/ExampleSection'
import { PropsTable } from '../../components/documentation/PropsTable'
import { getComponentDoc } from '../../docs/componentRegistry'
import type { ComponentDoc } from '../../docs/types'
import './component-page.css'

const toId = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-')

export function ComponentPage() {
  const { slug } = useParams()
  const component = slug ? getComponentDoc(slug) : undefined

  if (!component) {
    return (
      <div className="page content-page">
        <h1>Component not found</h1>
        <Link className="docs-back-link" to="/components">
          Browse all components
        </Link>
      </div>
    )
  }

  // The key resets the selected section when you move to another component.
  return <ComponentContent key={component.slug} component={component} />
}

function ComponentContent({ component }: { component: ComponentDoc }) {
  const [section, setSection] = useState<'examples' | 'props'>('examples')
  const [active, setActive] = useState('')

  const headings =
    section === 'examples'
      ? [
          ...component.examples.map(({ title }) => ({ id: toId(title), title })),
          { id: 'accessibility', title: 'Accessibility' },
          { id: 'usage', title: 'Usage guidelines' },
        ]
      : [
          { id: 'props', title: 'Props' },
          ...component.props.map(({ name }) => ({
            id: `prop-${toId(name)}`,
            title: name,
          })),
        ]

  // Highlight the heading currently near the top of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-80px 0px -60% 0px' },
    )
    document.querySelectorAll('.cp-anchor').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [section])

  return (
    <div className="cp">
      <div className="cp-main">
        <header>
          <h1>{component.title}</h1>
          <p className="page-description">{component.description}</p>
          <div className="docs-import-block">
            <code>{component.importStatement}</code>
          </div>
        </header>

        <div className="cp-sections">
          {(['examples', 'props'] as const).map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={section === name}
              onClick={() => setSection(name)}
            >
              {name === 'examples' ? 'Examples' : 'Props'}
            </button>
          ))}
        </div>

        {section === 'examples' ? (
          <>
            {component.examples.map((example) => (
              <div className="cp-anchor" id={toId(example.title)} key={example.title}>
                <ExampleSection example={example} />
              </div>
            ))}
            <div className="cp-anchor" id="accessibility">
              <h2>Accessibility</h2>
              <ul className="docs-guidelines-list">
                {component.accessibility.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="cp-anchor" id="usage">
              <h2>Usage guidelines</h2>
              <ul className="docs-guidelines-list">
                {component.usageNotes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </>
        ) : (
          <>
            <div className="cp-anchor" id="props">
              <h2>Props</h2>
              <PropsTable props={component.props} />
            </div>
            {component.props.map((prop) => (
              <div
                className="cp-anchor cp-prop"
                id={`prop-${toId(prop.name)}`}
                key={prop.name}
              >
                <h3>{prop.name}</h3>
                <p>{prop.description}</p>
                <code>{prop.type}</code>
                {prop.defaultValue && <small>Default: {prop.defaultValue}</small>}
              </div>
            ))}
          </>
        )}
      </div>

      <nav className="cp-toc" aria-label="On this page">
        <strong>On this page</strong>
        {headings.map(({ id, title }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? 'location' : undefined}
          >
            {title}
          </a>
        ))}
      </nav>
    </div>
  )
}
