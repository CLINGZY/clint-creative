import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '../styles/CinematicOpening.css'

gsap.registerPlugin(ScrollTrigger)

function CinematicOpening() {
  const sectionRef = useRef(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const context = gsap.context(() => {
      const environment = section.querySelector('.cinematic-opening__environment')
      const foreground = section.querySelector('.cinematic-opening__foreground')
      const portrait = section.querySelector('.cinematic-opening__portrait-mat img')
      const glow = section.querySelector('.cinematic-opening__depth-glow')
      const intro = section.querySelector('.cinematic-opening__intro')
      const message = section.querySelector('.cinematic-opening__spatial-message')

      const syncIntroInteraction = () => {
        const visible = Number(gsap.getProperty(intro, 'opacity')) > 0.05

        intro.style.pointerEvents = visible ? 'auto' : 'none'
        intro.inert = !visible
        intro.setAttribute('aria-hidden', String(!visible))
      }

      gsap.set(intro, {
        pointerEvents: 'auto',
      })

      gsap.set(message, {
        opacity: 0,
        scale: 0.12,
        xPercent: -50,
        yPercent: -50,
        transformOrigin: 'center center',
      })

      const timeline = gsap.timeline({
        onUpdate: syncIntroInteraction,
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${window.innerHeight * 2.2}`,
          scrub: 0.8,
          pin: true,
          pinSpacing: true,
          invalidateOnRefresh: true,
        },
      })

      timeline
        .to(environment, {
          scale: 1.12,
          x: '-4%',
          duration: 3.2,
          ease: 'none',
        }, 0)
        .to(foreground, {
          x: () => -window.innerWidth * 0.2,
          y: () => window.innerHeight * 0.04,
          scale: 1.08,
          rotationY: 12,
          rotationZ: -2,
          duration: 3.2,
          ease: 'none',
        }, 0)
        .to(portrait, {
          scale: 1.16,
          duration: 3.2,
          ease: 'none',
        }, 0)
        .to(glow, {
          x: '-12%',
          scale: 1.35,
          opacity: 0.65,
          duration: 3.2,
          ease: 'none',
        }, 0)
        .to(intro, {
          opacity: 0,
          y: -55,
          duration: 0.3,
          ease: 'none',
        }, 0.5)
        .to(message, {
          opacity: 1,
          scale: 1,
          duration: 3.2,
          ease: 'none',
        }, 0)

      syncIntroInteraction()
    }, section)

    ScrollTrigger.refresh()

    return () => context.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="cinematic-opening"
      aria-label="CLINT CREATIVE introduction"
    >
      <div className="cinematic-opening__world">
        <img
          className="cinematic-opening__environment"
          src="/assets/images/hero/coastal-film-environment.jpg"
          alt="A filmmaker working on a production beside the ocean at sunset"
          fetchPriority="high"
        />

        <div className="cinematic-opening__atmosphere" />
        <div className="cinematic-opening__depth-glow" />

        <div className="cinematic-opening__foreground">
          <div className="cinematic-opening__portrait-frame">
            <div className="cinematic-opening__portrait-mat">
              <img
                src="/assets/images/hero/home-hero.jpg"
                alt="An editorial bridal portrait"
                fetchPriority="high"
              />
            </div>
          </div>

          <div className="cinematic-opening__spatial-copy">
            <div className="cinematic-opening__spatial-message">
              <h2>
                Every moment
                <span>has a perspective.</span>
              </h2>
            </div>
          </div>
        </div>

        <div className="cinematic-opening__intro">
          <h1>
            Still images.
            <span>Moving stories.</span>
          </h1>

          <p>
            Photography and film shaped by the moments,
            people and ideas worth remembering.
          </p>

          <div className="cinematic-opening__actions">
            <Link to="/work">Explore the collection</Link>
            <Link to="/studio">Discover the studio</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CinematicOpening
