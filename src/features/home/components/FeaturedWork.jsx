import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { featuredWorkContent } from '../content/featuredWorkContent'
import '../styles/featured-work.css'

function FeaturedWork() {
  const projects = featuredWorkContent.projects
  const [activeIndex, setActiveIndex] = useState(0)
  const stageRef = useRef(null)
  const animationRef = useRef(null)

  const activeProject = projects[activeIndex]

  const handleProjectSelect = (index) => {
    setActiveIndex(index)

    if (window.innerWidth > 950) return

    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current)
    }

    requestAnimationFrame(() => {
      const stage = stageRef.current
      if (!stage) return

      const navigation = document.querySelector('.site-navigation')
      const navigationHeight = navigation?.getBoundingClientRect().height ?? 0

      const startY = window.scrollY
      const targetY =
        startY +
        stage.getBoundingClientRect().top -
        navigationHeight -
        20

      const distance = targetY - startY

      if (Math.abs(distance) < 5) return

      const duration = 900
      const startTime = performance.now()

      const easeInOutCubic = (progress) =>
        progress < 0.5
          ? 4 * progress ** 3
          : 1 - Math.pow(-2 * progress + 2, 3) / 2

      const animateScroll = (currentTime) => {
        const progress = Math.min(
          (currentTime - startTime) / duration,
          1
        )

        const easedProgress = easeInOutCubic(progress)

        window.scrollTo(
          0,
          startY + distance * easedProgress
        )

        if (progress < 1) {
          animationRef.current =
            requestAnimationFrame(animateScroll)
        } else {
          animationRef.current = null
        }
      }

      animationRef.current =
        requestAnimationFrame(animateScroll)
    })
  }

  if (!activeProject) return null

  return (
    <section className="featured-work">
      <div className="featured-work__inner">
        <div className="featured-work__heading">
          <h2>{featuredWorkContent.heading}</h2>
          <p>{featuredWorkContent.introduction}</p>
        </div>

        <div className="featured-work__exhibition">
          <div
            className="featured-work__stage"
            ref={stageRef}
            key={activeProject.id}
          >
            <img
              className="featured-work__stage-image"
              src={activeProject.image}
              alt={activeProject.imageAlt}
            />

            <div className="featured-work__stage-shade" />

            <div className="featured-work__stage-content">
              <h3>{activeProject.title}</h3>
              <p>{activeProject.description}</p>
              <Link to={`/work/${activeProject.slug}`}>
                Explore project
              </Link>
            </div>
          </div>

          <div className="featured-work__selection">
            {projects.map((project, index) => (
              <button
                className={`featured-work__choice ${
                  index === activeIndex ? 'is-active' : ''
                }`}
                type="button"
                key={project.id}
                onClick={() => handleProjectSelect(index)}
                aria-label={`View ${project.title}`}
                aria-pressed={index === activeIndex}
              >
                <img src={project.image} alt="" />
                <span>{project.title}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="featured-work__footer">
          <Link to="/work">Discover all work</Link>
        </div>
      </div>
    </section>
  )
}

export default FeaturedWork
