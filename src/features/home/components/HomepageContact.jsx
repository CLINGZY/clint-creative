import { Link } from 'react-router-dom'
import { homepageContactContent } from '../content/homepageContactContent'
import '../styles/homepage-contact.css'

function HomepageContact() {
  const { heading, description, image, imageAlt, linkLabel } =
    homepageContactContent

  return (
    <section className="homepage-contact">
      <div className="homepage-contact__image">
        <img src={image} alt={imageAlt} loading="lazy" />
      </div>

      <div className="homepage-contact__content">
        <h2>{heading}</h2>
        <p>{description}</p>
        <Link className="homepage-contact__link" to="/contact">
          {linkLabel}
        </Link>
      </div>
    </section>
  )
}

export default HomepageContact
