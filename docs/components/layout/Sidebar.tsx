import { ChevronDown, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'

import { navigation } from '../../app/navigation'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [expandedGroups, setExpandedGroups] = useState<string[]>([
    'Getting started',
    'Components',
  ])

  function toggleGroup(title: string) {
    setExpandedGroups((current) =>
      current.includes(title)
        ? current.filter((item) => item !== title)
        : [...current, title],
    )
  }

  return (
    <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
      <div className="sidebar-heading">Documentation</div>

      {navigation.map((group) => {
        const GroupIcon = group.icon
        const expanded = expandedGroups.includes(group.title)

        return (
          <section className="nav-group" key={group.title}>
            <button
              className="nav-group-trigger"
              onClick={() => toggleGroup(group.title)}
              aria-expanded={expanded}
            >
              <span>
                <GroupIcon size={16} />
                {group.title}
              </span>

              {expanded ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
            </button>

            {expanded && (
              <div className="nav-group-items">
                {group.items.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `nav-link ${isActive ? 'nav-link-active' : ''}`
                    }
                  >
                    {item.title}
                  </NavLink>
                ))}
              </div>
            )}
          </section>
        )
      })}

      <div className="sidebar-footer">
        <span className="status-dot" />
        Design system in development
      </div>
    </aside>
  )
}
