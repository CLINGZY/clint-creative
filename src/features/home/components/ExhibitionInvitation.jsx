import { Link } from 'react-router-dom'
import { exhibitionInvitationContent } from '../content/exhibitionInvitationContent'
import '../styles/exhibition-invitation.css'

function ExhibitionInvitation() {
  const content = exhibitionInvitationContent

  return (
    <section className="exhibition-invitation">
      <div className="exhibition-invitation__environment">
        <div className="exhibition-invitation__architecture">
          <div className="exhibition-invitation__outer-arch">
            <div className="exhibition-invitation__inner-arch">
              <div className="exhibition-invitation__light" />

              <div className="exhibition-invitation__gallery-space">
                <div className="exhibition-invitation__gallery-frame">
                  <img
                    className="exhibition-invitation__gallery-image"
                    src="/assets/images/projects/exhibition-feature.jpg"
                    alt="Fashion editorial artwork displayed in the CLINT CREATIVE exhibition"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="exhibition-invitation__floor" />
        </div>

        <div className="exhibition-invitation__copy">
          <h2>
            {content.heading[0]}
            <span>{content.heading[1]}</span>
          </h2>

          <p>{content.description}</p>

          <Link to="/exhibition">
            {content.action}
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ExhibitionInvitation
