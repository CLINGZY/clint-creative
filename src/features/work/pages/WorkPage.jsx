import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { workContent } from '../content/workContent'
import '../styles/work-page.css'

const filters = [
  { label: 'Everything', value: 'all' },
  { label: 'Photography', value: 'photography' },
  { label: 'Films', value: 'film' },
]

function WorkPage() {
  const [activeFilter, setActiveFilter] = useState('all')

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'all') return workContent.projects

    return workContent.projects.filter(
      (project) => project.type === activeFilter,
    )
  }, [activeFilter])

  return (
    <main className="work-page">
      <section className="work-hero">
        <div className="work-hero__copy">
          <h1>{workContent.heading}</h1>
          <p>{workContent.introduction}</p>
        </div>

        <div className="work-hero__image">
          <img
            src={workContent.heroImage}
            alt={workContent.heroImageAlt}
            fetchPriority="high"
          />
        </div>
      </section>

      <section className="work-collection" aria-label="Selected projects">
        <div className="work-collection__top">
          <h2>Selected work</h2>

          <div className="work-filters" aria-label="Filter projects">
            {filters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                className={
                  activeFilter === filter.value
                    ? 'work-filter is-active'
                    : 'work-filter'
                }
                aria-pressed={activeFilter === filter.value}
                onClick={() => setActiveFilter(filter.value)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="work-grid">
          {visibleProjects.map((project) => (
            <article
              className={`work-card ${project.className}`}
              key={project.id}
            >
              <Link
                className="work-card__link"
                to={`/work/${project.id}`}
                aria-label={`View ${project.title}`}
              >
                <div className="work-card__image">
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                  />
                </div>

                <div className="work-card__details">
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.category}</p>
                  </div>
                  <span>{project.medium}</span>
                </div>
              </Link>
            </article>
          ))}
        </div>

        {visibleProjects.length === 0 && (
          <p className="work-empty">No projects in this collection yet.</p>
        )}
      </section>

      <section className="work-pathways">
        <Link to="/work/photography" className="work-pathway">
          <img
            src="/assets/images/portfolio/portraits/human-stories.jpg"
            alt="Portrait photography collection"
            loading="lazy"
          />
          <span className="work-pathway__title">Photography</span>
          <span className="work-pathway__description">
            Portraits, weddings, fashion and more.
          </span>
        </Link>

        <Link to="/work/films" className="work-pathway">
          <img
            src="/assets/images/portfolio/events/soundwave-live.jpg"
            alt="Film production collection"
            loading="lazy"
          />
          <span className="work-pathway__title">Films</span>
          <span className="work-pathway__description">
            Stories told through motion and sound.
          </span>
        </Link>
      </section>
    </main>
  )
}

export default WorkPage
