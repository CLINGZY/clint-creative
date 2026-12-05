import { Link } from 'react-router-dom'
import { servicesOverviewContent } from '../content/servicesOverviewContent'
import '../styles/services-overview.css'

function ServicesOverview() {
  const content = servicesOverviewContent

  return (
    <section
      className="services-overview"
      aria-labelledby="services-overview-title"
    >
      <div className="services-overview__inner">
        <div className="services-overview__intro">
          <h2 id="services-overview-title">
            {content.heading[0]}
            <span>{content.heading[1]}</span>
          </h2>

          <p>{content.introduction}</p>

          <Link className="services-overview__all-link" to="/services">
            {content.actionLabel}
          </Link>
        </div>

        <div className="services-overview__worlds">
          {content.services.map((service) => (
            <article
              className={`services-overview__world services-overview__world--${service.composition}`}
              key={service.id}
            >
              <Link
                className="services-overview__world-link"
                to={`/services/${service.slug}`}
                aria-label={`Explore ${service.title}`}
              >
                <div className="services-overview__image">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    style={{ objectPosition: service.position }}
                    loading="lazy"
                  />
                </div>

                <div className="services-overview__atmosphere" />

                <div className="services-overview__world-content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <span>{service.detail}</span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesOverview
