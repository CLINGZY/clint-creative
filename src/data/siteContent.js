import { workContent } from '../features/work/content/workContent.js'
import { photographyContent } from '../features/photography/content/photographyContent.js'

export const projects = [
  ...workContent.projects.map((project) => ({
    ...project,
    description: {
      'human-stories': 'Character, connection and the quiet details that make a portrait feel personal.',
      'ember-edit': 'An exploration of form, texture and contemporary style.',
      'soundwave-live': 'The atmosphere, movement and energy of a live performance.',
      'form-in-motion': 'A visual study of material, shape and the details that define a product.',
    }[project.id],
    service: {
      'human-stories': 'People & portraits',
      'ember-edit': 'Fashion & editorial',
      'soundwave-live': 'Events & film',
      'form-in-motion': 'Commercial & product',
    }[project.id],
  })),
  {
    id: 'wedding-stories',
    title: 'The Wedding Stories',
    category: 'Weddings',
    medium: 'Photography',
    type: 'photography',
    image: '/assets/images/services/weddings.jpg',
    alt: 'A wedding scene captured in warm cinematic light.',
    className: 'work-card--landscape',
    description: 'A considered record of the people, atmosphere and moments surrounding a wedding.',
    service: 'Weddings & engagements',
  },
]

export const photographyProjects = photographyContent.projects.filter((item) => ['wedding-stories', 'human-stories', 'ember-edit'].includes(item.id)).map((item) => ({
  ...item,
  className: item.layout,
  medium: 'Photography',
  description: projects.find((project) => project.id === item.id)?.description || 'A selected photographic story.',
  service: projects.find((project) => project.id === item.id)?.service || item.category,
}))

export const services = [
  {
    slug: 'weddings',
    title: 'Weddings & engagements',
    homeTitle: 'Weddings',
    image: '/assets/images/services/weddings.jpg',
    alt: 'Wedding photography in warm editorial light.',
    short: 'The people, feeling and details of a day that deserves to be remembered.',
    description: 'From the anticipation before the ceremony to the celebrations that follow, we create a thoughtful visual record of the day. Coverage can include preparations, ceremony, reception, engagement portraits and a finished film.',
    coverage: ['Wedding day photography', 'Engagement and couple portraits', 'Wedding films', 'Albums and finished collections'],
    related: ['wedding-stories', 'human-stories', 'soundwave-live'],
  },
  {
    slug: 'portraits-lifestyle',
    title: 'People & portraits',
    homeTitle: 'Portraits & Lifestyle',
    image: '/assets/images/services/portraits.jpg',
    alt: 'An intimate portrait in natural light.',
    short: 'Portraits for individuals, couples, families and every new chapter.',
    description: 'Portrait sessions are shaped around the people in front of the camera. From maternity and newborn sessions to birthdays, graduations, family gatherings and personal portraits, the approach stays relaxed and intentional.',
    coverage: ['Individual and couple portraits', 'Maternity and newborn sessions', 'Family and birthday photography', 'Graduation and milestone portraits'],
    related: ['human-stories', 'wedding-stories', 'ember-edit'],
  },
  {
    slug: 'fashion-editorial',
    title: 'Fashion & editorial',
    homeTitle: 'Fashion & Editorial',
    image: '/assets/images/services/fashion.jpg',
    alt: 'Fashion editorial photography.',
    short: 'Distinctive imagery for designers, publications and creative ideas.',
    description: 'Concept-led photography for fashion, beauty and editorial stories. We work from the visual direction outward, bringing together styling, location, lighting and image-making into a coherent series.',
    coverage: ['Fashion editorials', 'Lookbooks and collections', 'Beauty and campaign portraits', 'Creative direction and production'],
    related: ['ember-edit', 'human-stories', 'form-in-motion'],
  },
  {
    slug: 'events',
    title: 'Events & celebrations',
    homeTitle: 'Events',
    image: '/assets/images/services/events.jpg',
    alt: 'A live event photographed on stage.',
    short: 'The atmosphere and defining moments of gatherings large and small.',
    description: 'From private celebrations and anniversaries to conferences, concerts, religious ceremonies and corporate events, coverage balances the key moments with the details and interactions around them.',
    coverage: ['Private and family celebrations', 'Corporate and public events', 'Religious ceremonies', 'Concerts and live performances'],
    related: ['soundwave-live', 'wedding-stories', 'human-stories'],
  },
  {
    slug: 'commercial-product',
    title: 'Commercial & product',
    homeTitle: 'Commercial & Product',
    image: '/assets/images/services/commercial.jpg',
    alt: 'A commercial product photographed in sculptural light.',
    short: 'Clear, expressive visuals for products, spaces and brands.',
    description: 'Product and commercial productions are built around what needs to be communicated. We create considered imagery for products, campaigns, business profiles, real estate and brand storytelling.',
    coverage: ['Product and advertising photography', 'Brand and business imagery', 'Real estate and interiors', 'Campaign content'],
    related: ['form-in-motion', 'ember-edit', 'human-stories'],
  },
  {
    slug: 'video-production',
    title: 'Film production',
    homeTitle: 'Film Production',
    image: '/assets/images/services/film-production.jpg',
    alt: 'A filmmaker operating a cinema camera on location.',
    short: 'Stories told through movement, sound and a deliberate point of view.',
    description: 'From brand films and promotional pieces to event coverage and corporate stories, each production is planned around its audience, message and final use.',
    coverage: ['Brand and promotional films', 'Event films', 'Corporate stories', 'Short-form social video'],
    related: ['soundwave-live', 'form-in-motion'],
  },
]

export const journalEntries = [
  {
    slug: 'the-art-of-being-present',
    title: 'The art of being present',
    category: 'Perspective',
    image: '/assets/images/studio/studio-introduction.jpg',
    alt: 'A quiet studio portrait.',
    excerpt: 'The most meaningful frames often begin with attention rather than equipment.',
    body: [
      'A photograph can preserve much more than the arrangement of people and light. It can hold the atmosphere of a room, the pause before a conversation, or the small gesture that might otherwise pass unnoticed.',
      'Being present is part of the work. It means understanding what is happening around the camera and knowing when to guide a moment, and when to leave it alone.',
    ],
  },
  {
    slug: 'building-a-visual-story',
    title: 'Building a visual story',
    category: 'Process',
    image: '/assets/images/process/pre-production.jpg',
    alt: 'A visual production plan.',
    excerpt: 'A strong visual result is shaped long before the first frame is made.',
    body: [
      'A clear brief gives a production direction. References, locations, timing, styling and the intended use of the final images all influence the decisions made on set.',
      'Preparation does not remove spontaneity. It creates the conditions for it, allowing the team to respond to the moments that make a project distinct.',
    ],
  },
  {
    slug: 'light-shape-and-feeling',
    title: 'Light, shape and feeling',
    category: 'Craft',
    image: '/assets/images/portfolio/fashion/ember-edit.jpg',
    alt: 'A fashion editorial portrait.',
    excerpt: 'Light does more than reveal a subject. It gives an image its character.',
    body: [
      'The direction, softness and contrast of light change how a subject is understood. A restrained setup can bring attention to texture; a more dramatic one can create depth and atmosphere.',
      'The goal is not to use the most light or the most equipment. It is to make choices that support the story being told.',
    ],
  },
]

export const investmentTypes = [
  { title: 'Portrait sessions', description: 'Individuals, couples, maternity, newborn and family sessions.' },
  { title: 'Events & celebrations', description: 'Coverage shaped around the event, duration and final deliverables.' },
  { title: 'Weddings', description: 'Photography and film coverage for the full celebration.' },
  { title: 'Commercial productions', description: 'Creative production scoped to the brief, usage and production needs.' },
]
