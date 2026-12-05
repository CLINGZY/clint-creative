import { Link } from 'react-router-dom'
import { studioIntroductionContent } from '../content/studioIntroductionContent'
import '../styles/studio-introduction.css'

function StudioIntroduction() {
  const content = studioIntroductionContent

  return (
    <section
      className="studio-introduction"
      id="studio-introduction"
      aria-labelledby="studio-introduction-title"
    >
      <div className="studio-introduction__scene">
        <div className="studio-introduction__image">
          <img
            src="/assets/images/studio/studio-introduction.jpg"
            alt={content.imageAlt}
            loading="lazy"
          />
        </div>

        <div className="studio-introduction__depth" />

        <div className="studio-introduction__ghost-type" aria-hidden="true">
          STUDIO
        </div>

        <div className="studio-introduction__main">
          <h2 id="studio-introduction-title">
            {content.heading[0]}
            <span>{content.heading[1]}</span>
          </h2>

          <div className="studio-introduction__statement">
            <p>{content.statement}</p>
            <Link to="/studio">{content.linkLabel}</Link>
          </div>
        </div>

        <div className="studio-introduction__bottom">
          <p>{content.closingStatement}</p>
        </div>
      </div>
    </section>
  )
}

export default StudioIntroduction
