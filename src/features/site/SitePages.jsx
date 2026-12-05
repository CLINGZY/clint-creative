import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { business } from '../../config/business'
import { investmentTypes, journalEntries, photographyProjects, projects, services } from '../../data/siteContent'
import './site-pages.css'

const whatsappNumber = business.contact.whatsapp
const whatsappUrl = (message) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
const phoneUrl = `tel:+${business.contact.whatsapp}`
const storageKey = 'clint-creative-favourites'

function readFavourites() {
  try {
    const value = JSON.parse(window.localStorage.getItem(storageKey) || '[]')
    return Array.isArray(value) ? value.filter((id) => typeof id === 'string' && projects.some((project) => project.id === id)) : []
  } catch {
    return []
  }
}

function WhatsAppLink({ children, message, className = '' }) {
  return <a className={className} href={whatsappUrl(message || 'Hello CLINT CREATIVE, I would like to discuss a photography or film project.')} target="_blank" rel="noopener noreferrer">{children}</a>
}

function PageIntro({ title, description, image, alt = '', tone = 'light', layout = 'split' }) {
  return (
    <section className={`site-intro site-intro--${tone} site-intro--${layout}`}>
      <div className="site-intro__copy"><h1>{title}</h1><p>{description}</p></div>
      {image && <div className="site-intro__image"><img src={image} alt={alt} /></div>}
    </section>
  )
}

function ProjectCard({ project, className = '' }) {
  return (
    <Link className={`site-project-card ${className}`} to={`/work/${project.id}`}>
      <div className="site-project-card__image"><img src={project.image} alt={project.alt} loading="lazy" /></div>
      <div className="site-project-card__details"><div><h3>{project.title}</h3><p>{project.category}</p></div><span>{project.medium}</span></div>
    </Link>
  )
}

function SectionHeading({ title, description }) {
  return <div className="site-section-heading"><h2>{title}</h2>{description && <p>{description}</p>}</div>
}

export function ProjectPage() {
  const { projectId } = useParams()
  const project = projects.find((item) => item.id === projectId)
  const [savedIds, setSavedIds] = useState(readFavourites)
  const saved = savedIds.includes(projectId)

  useEffect(() => {
    const sync = () => setSavedIds(readFavourites())
    window.addEventListener('storage', sync)
    window.addEventListener('clint-favourites-change', sync)
    return () => {
      window.removeEventListener('storage', sync)
      window.removeEventListener('clint-favourites-change', sync)
    }
  }, [])

  if (!project) return <NotFoundPage />

  const toggleSaved = () => {
    const current = readFavourites()
    const next = current.includes(projectId) ? current.filter((id) => id !== projectId) : [...current, projectId]
    window.localStorage.setItem(storageKey, JSON.stringify(next))
    setSavedIds(next)
    window.dispatchEvent(new Event('clint-favourites-change'))
  }

  const related = projects.filter((item) => item.id !== project.id && item.service === project.service).slice(0, 2)
  const recommendations = related.length ? related : projects.filter((item) => item.id !== project.id).slice(0, 2)

  return (
    <main className="project-page">
      <div className="project-page__navigation"><Link to="/work">Back to selected work</Link><div><button type="button" onClick={toggleSaved} aria-pressed={saved}>{saved ? 'Remove from saved work' : 'Save this work'}</button><Link to="/favourites">View saved work</Link></div></div>
      <div className="project-page__hero"><img src={project.image} alt={project.alt} /></div>
      <section className="project-page__story">
        <div><h1>{project.title}</h1><p>{project.category}</p></div>
        <div><p className="project-page__description">{project.description}</p><p className="project-page__meta">{project.medium} · {project.service}</p><WhatsAppLink message={`Hello CLINT CREATIVE, I would like to discuss a project similar to ${project.title}.`}>Discuss a similar project</WhatsAppLink></div>
      </section>
      <section className="site-section project-page__related"><SectionHeading title="Explore more work" /><div className="site-project-grid">{recommendations.map((item) => <ProjectCard key={item.id} project={item} />)}</div></section>
    </main>
  )
}

export function FilmsPage() {
  const films = projects.filter((item) => item.type === 'film')
  return (
    <main className="site-page">
      <PageIntro title="Stories in motion." description="Film work shaped around atmosphere, movement and a clear point of view." image="/assets/images/services/film-production.jpg" alt="A filmmaker working on location." tone="dark" layout="films" />
      <section className="site-section"><SectionHeading title="Selected films" description="Moving image for live moments, brands and ideas." /><div className="site-project-grid">{films.map((project) => <ProjectCard key={project.id} project={project} />)}</div></section>
      <section className="site-callout"><h2>Have a story to tell?</h2><WhatsAppLink message="Hello CLINT CREATIVE, I would like to discuss a film production.">Talk about a film</WhatsAppLink></section>
    </main>
  )
}

export function ServicesPage() {
  return (
    <main className="site-page">
      <PageIntro title="Made for the moments that matter." description="Photography and film for people, celebrations, creative ideas and businesses." image="/assets/images/services/events.jpg" alt="An event in progress." />
      <section className="site-section site-services-grid">
        {services.map((service, index) => <Link key={service.slug} to={`/services/${service.slug}`} className={`site-service-card site-service-card--${index % 2 ? 'offset' : 'base'}`}><div className="site-service-card__image"><img src={service.image} alt={service.alt} loading="lazy" /></div><div className="site-service-card__copy"><h2>{service.title}</h2><p>{service.short}</p><span>Explore service</span></div></Link>)}
      </section>
      <section className="site-callout"><h2>Not sure where your project fits?</h2><WhatsAppLink message="Hello CLINT CREATIVE, I have a project in mind and would like some guidance.">Tell us what you have in mind</WhatsAppLink></section>
    </main>
  )
}

export function ServiceDetailPage() {
  const { serviceSlug } = useParams()
  const service = services.find((item) => item.slug === serviceSlug)
  if (!service) return <NotFoundPage />
  const related = projects.filter((project) => service.related.includes(project.id))
  return (
    <main className="site-page">
      <PageIntro title={service.title} description={service.short} image={service.image} alt={service.alt} tone="dark" layout="service" />
      <section className="service-detail">
        <div className="service-detail__description"><h2>Built around your brief.</h2><p>{service.description}</p></div>
        <div className="service-detail__coverage"><h2>What we can create</h2><ul>{service.coverage.map((item) => <li key={item}>{item}</li>)}</ul><WhatsAppLink message={`Hello CLINT CREATIVE, I would like to enquire about ${service.title.toLowerCase()}.`}>Enquire about this service</WhatsAppLink></div>
      </section>
      {related.length > 0 && <section className="site-section"><SectionHeading title="Related work" description="Explore work connected to this service."/><div className="site-project-grid">{related.map((project) => <ProjectCard key={project.id} project={project}/>)}</div></section>}
    </main>
  )
}

export function StudioPage() {
  return (
    <main className="site-page studio-page">
      <PageIntro title="A thoughtful approach to image-making." description="Photography and film brought together through considered planning, attentive production and careful finishing." image="/assets/images/studio/studio-introduction.jpg" alt="A behind-the-scenes studio environment." tone="dark" layout="studio" />
      <section className="studio-statement"><p>We believe the strongest images do more than show what happened. They bring you back to how it felt.</p></section>
      <section className="studio-process">
        <div className="studio-process__intro"><h2>From first thought to final frame.</h2><p>Every production moves through a series of connected decisions. Each stage gives the next one a stronger foundation.</p></div>
        <div className="studio-process__stages">
          <article><img src="/assets/images/process/pre-production.jpg" alt="Planning a visual production." loading="lazy"/><div><h3>Pre-production</h3><p>We understand the brief, shape the idea and plan the details that make the shoot purposeful.</p></div></article>
          <article><img src="/assets/images/process/production.jpg" alt="A camera operator working on set." loading="lazy"/><div><h3>Production</h3><p>We bring the plan to life while staying attentive to the moments that happen naturally.</p></div></article>
          <article><img src="/assets/images/process/post-production.jpg" alt="Images being refined in post-production." loading="lazy"/><div><h3>Post-production</h3><p>Selection, editing, colour and sound give the finished work a consistent voice.</p></div></article>
          <article><img src="/assets/images/process/delivery.jpg" alt="A finished visual collection prepared for delivery." loading="lazy"/><div><h3>Delivery</h3><p>The final photographs and films are prepared in the formats agreed for the project.</p></div></article>
        </div>
      </section>
      <section className="site-callout"><h2>Good work begins with a conversation.</h2><WhatsAppLink message="Hello CLINT CREATIVE, I would like to start a project conversation.">Start a conversation</WhatsAppLink></section>
    </main>
  )
}

export function InvestmentPage() {
  return (
    <main className="site-page">
      <PageIntro title="An investment in the way you remember." description="Every project is different. The scope is shaped around the coverage, creative direction and deliverables you need." image="/assets/images/services/commercial.jpg" alt="A commercial photography setup." layout="investment"/>
      <section className="investment-intro"><h2>Thoughtful work. Clear scope.</h2><p>Rather than one-size-fits-all packages, we build each proposal around the brief. Share the date, location, type of coverage and what you need delivered, and we can discuss the right approach.</p></section>
      <section className="investment-list">{investmentTypes.map((item) => <article key={item.title}><div><h2>{item.title}</h2><p>{item.description}</p></div><WhatsAppLink message={`Hello CLINT CREATIVE, I would like to request an estimate for ${item.title.toLowerCase()}.`}>Request an estimate</WhatsAppLink></article>)}</section>
      <section className="site-callout"><h2>Tell us what you are planning.</h2><WhatsAppLink message="Hello CLINT CREATIVE, I would like to request an estimate for a photography or film project.">Request an estimate</WhatsAppLink></section>
    </main>
  )
}

export function JournalPage() {
  return (
    <main className="site-page">
      <PageIntro title="Notes from behind the frame." description="Thoughts on photography, film, visual storytelling and the process behind the finished work." image="/assets/images/process/pre-production.jpg" alt="A visual production plan." layout="journal"/>
      <section className="site-section journal-grid">{journalEntries.map((entry) => <Link key={entry.slug} to={`/journal/${entry.slug}`} className="journal-card"><div><img src={entry.image} alt={entry.alt} loading="lazy"/></div><p>{entry.category}</p><h2>{entry.title}</h2><span>{entry.excerpt}</span></Link>)}</section>
    </main>
  )
}

export function JournalEntryPage() {
  const { entrySlug } = useParams()
  const entry = journalEntries.find((item) => item.slug === entrySlug)
  if (!entry) return <NotFoundPage />
  const related = journalEntries.filter((item) => item.slug !== entry.slug)
  return (
    <main className="journal-entry">
      <Link to="/journal" className="journal-entry__back">Back to journal</Link>
      <div className="journal-entry__hero"><img src={entry.image} alt={entry.alt}/></div>
      <article><h1>{entry.title}</h1>{entry.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</article>
      <section className="journal-entry__related"><h2>Continue reading</h2><div>{related.slice(0,2).map((item) => <Link key={item.slug} to={`/journal/${item.slug}`}>{item.title}</Link>)}</div></section>
    </main>
  )
}

export function ContactPage() {
  return (
    <main className="contact-page">
      <div className="contact-page__image"><img src="/assets/images/studio/contact-portrait.jpg" alt="A quiet editorial portrait in warm evening light."/></div>
      <section className="contact-page__copy"><h1>Let’s make something worth remembering.</h1><p>Tell us what you are planning, what matters to you and how you would like it captured.</p><div className="contact-page__actions"><WhatsAppLink message="Hello CLINT CREATIVE, I would like to discuss a photography or film project.">Start a WhatsApp conversation</WhatsAppLink><a href={phoneUrl}>Call the studio</a></div><p className="contact-page__number">{business.contact.phone}</p></section>
    </main>
  )
}

export function FavouritesPage() {
  const [saved, setSaved] = useState(readFavourites)
  useEffect(() => {
    const sync = () => setSaved(readFavourites())
    window.addEventListener('storage', sync)
    window.addEventListener('clint-favourites-change', sync)
    return () => {
      window.removeEventListener('storage', sync)
      window.removeEventListener('clint-favourites-change', sync)
    }
  }, [])
  const savedProjects = useMemo(() => projects.filter((item) => saved.includes(item.id)), [saved])
  const remove = (id) => {
    const next = saved.filter((item) => item !== id)
    window.localStorage.setItem(storageKey, JSON.stringify(next))
    setSaved(next)
    window.dispatchEvent(new Event('clint-favourites-change'))
  }
  return (
    <main className="site-page">
      <PageIntro title="Your saved work." description="A place to keep the photographs and films you want to return to."/>
      <section className="site-section">
        <SectionHeading title={savedProjects.length ? `${savedProjects.length} saved ${savedProjects.length === 1 ? 'project' : 'projects'}` : 'Nothing saved yet'}/>
        {savedProjects.length ? <div className="site-project-grid">{savedProjects.map((project) => <div className="favourite-item" key={project.id}><ProjectCard project={project}/><button type="button" onClick={() => remove(project.id)}>Remove from saved work</button></div>)}</div> : <div className="favourites-empty"><p>Save a project from its detail page and it will appear here on this device.</p><Link to="/work">Explore selected work</Link></div>}
      </section>
    </main>
  )
}

export function ExhibitionPage() {
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    if (!selected) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [selected])

  return (
    <main className="exhibition-page">
      <section className="exhibition-opening"><div><h1>Look closer.</h1><p>A curated view of selected photographs and films. Browse at your own pace.</p><Link to="/work">Explore all work</Link></div><img src="/assets/images/projects/exhibition-feature.jpg" alt="Selected fashion editorial artwork."/></section>
      <section className="exhibition-collection" aria-label="Curated exhibition">
        {projects.map((project, index) => <button key={project.id} type="button" className={`exhibition-artwork exhibition-artwork--${index + 1}`} onClick={() => setSelected(project)}><span className="exhibition-artwork__image"><img src={project.image} alt={project.alt} loading="lazy"/></span><span className="exhibition-artwork__details"><strong>{project.title}</strong><span>{project.category}</span></span></button>)}
      </section>
      {selected && <div className="exhibition-lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onClick={(event) => { if (event.target === event.currentTarget) setSelected(null) }}><button type="button" className="exhibition-lightbox__close" onClick={() => setSelected(null)}>Close</button><img src={selected.image} alt={selected.alt}/><div><h2>{selected.title}</h2><p>{selected.category}</p><Link to={`/work/${selected.id}`} onClick={() => setSelected(null)}>View project</Link></div></div>}
    </main>
  )
}

export function NotFoundPage() {
  return <main className="site-not-found"><h1>This page is out of frame.</h1><p>The page you are looking for could not be found.</p><Link to="/">Return home</Link></main>
}
