import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { photographyContent } from '../content/photographyContent'
import { photographyProjects } from '../../../data/siteContent'
import '../styles/photography-page.css'

function PhotographyPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const visibleProjects = useMemo(() => {
    if (activeCategory === 'all') return photographyProjects
    return photographyProjects.filter((project) => project.type === activeCategory)
  }, [activeCategory])

  return (
    <main className="photography-page">
      <section className="photography-opening">
        <div className="photography-opening__copy">
          <Link className="photography-opening__back" to="/work">All work</Link>
          <h1>{photographyContent.heading}</h1>
          <p>{photographyContent.introduction}</p>
        </div>
        <div className="photography-opening__image">
          <img src="/assets/images/services/weddings.jpg" alt="Wedding photography in warm editorial light." fetchPriority="high" />
        </div>
      </section>

      <section className="photography-collection" aria-label="Photography collection">
        <div className="photography-collection__heading">
          <h2>Explore the collection</h2>
          <div className="photography-filters" aria-label="Filter photography by category">
            {photographyContent.categories.map((category) => (
              <button
                key={category.value}
                type="button"
                className={activeCategory === category.value ? 'photography-filter is-active' : 'photography-filter'}
                aria-pressed={activeCategory === category.value}
                onClick={() => setActiveCategory(category.value)}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        <div className="photography-grid">
          {visibleProjects.map((project) => (
            <Link key={project.id} to={`/work/${project.id}`} className={`photography-card ${project.layout}`} aria-label={`View ${project.title}`}>
              <div className="photography-card__image"><img src={project.image} alt={project.alt} loading="lazy" /></div>
              <div className="photography-card__details"><h3>{project.title}</h3><p>{project.category}</p></div>
            </Link>
          ))}
        </div>
        {visibleProjects.length === 0 && <p className="photography-empty">No photographs in this category yet.</p>}
      </section>

      <section className="photography-films-link">
        <div className="photography-films-link__image"><img src="/assets/images/services/film-production.jpg" alt="A film production in progress." loading="lazy" /></div>
        <div className="photography-films-link__copy"><h2>Stories in motion.</h2><p>Explore our film work.</p><Link to="/work/films">Discover films</Link></div>
      </section>
    </main>
  )
}

export default PhotographyPage
