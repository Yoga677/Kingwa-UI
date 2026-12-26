import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import { ExampleSection } from '../../components/documentation/ExampleSection'
import { PropsTable } from '../../components/documentation/PropsTable'
import { getComponentDoc } from '../../docs/componentRegistry'
import type { ComponentDoc } from '../../docs/types'
import './component-page.css'

interface Heading {
  id: string
  title: string
  children?: Heading[]
}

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

  const headings: Heading[] =
    section === 'examples'
      ? [
          ...component.examples.map(({ title, children }) => ({
            id: toId(title),
            title,
            children: children?.map((child) => ({
              id: toId(`${title} ${child.title}`),
              title: child.title,
            })),
          })),
          { id: 'accessibility', title: 'Accessibility' },
          { id: 'usage', title: 'Usage guidelines' },
        ]
      : [
          {
            id: 'props',
            title: 'Props',
            children: component.props.map(({ name }) => ({
              id: `prop-${toId(name)}`,
              title: name,
            })),
          },
        ]

  // The current item is the last heading that has scrolled past the top bar.
  useEffect(() => {
    function update() {
      const anchors = [...document.querySelectorAll('.cp-anchor')]
      const atBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      // Short last sections never reach the top, so prefer the clicked one there.
      const current = atBottom
        ? (anchors.find((el) => `#${el.id}` === window.location.hash) ?? anchors.at(-1))
        : (anchors.filter((el) => el.getBoundingClientRect().top <= 120).at(-1) ??
          anchors[0])
      setActive(current?.id ?? '')
    }

    const frame = requestAnimationFrame(update)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('hashchange', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('hashchange', update)
    }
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
              <div className="cp-group" key={example.title}>
                <div className="cp-anchor" id={toId(example.title)}>
                  <ExampleSection example={example} />
                </div>
                {example.children?.map((child) => (
                  <div
                    className="cp-anchor"
                    id={toId(`${example.title} ${child.title}`)}
                    key={child.title}
                  >
                    <ExampleSection example={child} />
                  </div>
                ))}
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
        <TocList items={headings} active={active} />
      </nav>
    </div>
  )
}

function TocList({ items, active }: { items: Heading[]; active: string }) {
  return (
    <ul>
      {items.map(({ id, title, children }) => (
        <li
          key={id}
          data-open={children?.some((child) => child.id === active) || undefined}
        >
          <a href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
            {title}
          </a>
          {children && <TocList items={children} active={active} />}
        </li>
      ))}
    </ul>
  )
}
