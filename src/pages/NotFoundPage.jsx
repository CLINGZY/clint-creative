import { Link } from 'react-router-dom'
import { notFoundContent } from './content/systemPages'

function NotFoundPage() {
  const content = notFoundContent

  return (
    <main className="not-found-page">
      <p>{content.code}</p>
      <h1>{content.title}</h1>
      <p>{content.description}</p>
      <Link to="/">{content.returnLabel}</Link>
    </main>
  )
}

export default NotFoundPage
