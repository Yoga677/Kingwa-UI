import { ArrowRight, Search, X } from 'lucide-react'
import { useMemo, useState } from 'react'

import { searchItems } from '../../app/navigation'

interface SearchDialogProps {
  onClose: () => void
  onNavigate: (path: string) => void
}

export function SearchDialog({ onClose, onNavigate }: SearchDialogProps) {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    if (!query) return searchItems

    return searchItems.filter((item) =>
      `${item.title} ${item.group}`.toLowerCase().includes(query),
    )
  }, [searchQuery])

  return (
    <div
      className="search-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        className="search-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Search documentation"
      >
        <div className="search-input-wrap">
          <Search size={19} />

          <input
            autoFocus
            placeholder="Search components and guides..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />

          <button className="icon-button" onClick={onClose} aria-label="Close search">
            <X size={17} />
          </button>
        </div>

        <div className="search-results">
          <p className="search-caption">
            {filteredItems.length ? 'SUGGESTIONS' : 'NO RESULTS FOUND'}
          </p>

          {filteredItems.map((item) => (
            <button
              key={item.path}
              className="search-result"
              onClick={() => onNavigate(item.path)}
            >
              <span>
                <strong>{item.title}</strong>
                <small>{item.group}</small>
              </span>

              <ArrowRight size={16} />
            </button>
          ))}
        </div>

        <div className="search-footer">
          <span>
            <kbd>ESC</kbd> to close
          </span>

          <span>
            <kbd>↵</kbd> Select a result
          </span>
        </div>
      </section>
    </div>
  )
}
