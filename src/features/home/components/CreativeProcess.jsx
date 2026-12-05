import { creativeProcessContent } from '../content/creativeProcessContent'
import '../styles/creative-process.css'

function CreativeProcess() {
  const content = creativeProcessContent

  return (
    <section className="creative-process">
      <div className="creative-process__inner">
        <header className="creative-process__header">
          <h2>{content.heading}</h2>
          <p>{content.introduction}</p>
        </header>

        <div className="creative-process__stages">
          {content.stages.map((stage) => (
            <article className="creative-process__stage" key={stage.title}>
              <div className="creative-process__image">
                <img
                  src={stage.image}
                  alt={stage.alt}
                  loading="lazy"
                />
              </div>

              <div className="creative-process__copy">
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CreativeProcess
