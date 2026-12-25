import { BookOpen } from 'lucide-react'
import { useParams } from 'react-router-dom'

const guideTitles: Record<string, string> = {
  introduction: 'Introduction',
  installation: 'Installation',
  theming: 'Theming',
}

export function GuidePage() {
  const { slug } = useParams()

  const title = slug ? guideTitles[slug] : undefined

  return (
    <div className="page content-page">
      <div className="breadcrumbs">Documentation / Getting started</div>

      <span className="eyebrow">GETTING STARTED</span>

      <h1>{title ?? 'Guide not found'}</h1>

      <p className="page-description">
        {title
          ? `${title} guide content will be added in the documentation phase.`
          : 'The requested guide does not exist.'}
      </p>

      <div className="info-panel">
        <BookOpen size={20} />

        <div>
          <strong>Documentation foundation</strong>

          <p>
            This route is ready. We will add detailed guides, code examples and practical
            instructions in the next milestone.
          </p>
        </div>
      </div>
    </div>
  )
}
