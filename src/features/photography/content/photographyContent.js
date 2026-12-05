export const photographyContent = {
  heading: 'Photography.',
  introduction: 'People, places and moments, captured with intention.',
  categories: [
    { label: 'All photography', value: 'all' },
    { label: 'Weddings', value: 'weddings' },
    { label: 'Portraits & Lifestyle', value: 'portraits' },
    { label: 'Fashion & Editorial', value: 'fashion' },
  ],
  projects: [
    {
      id: 'wedding-stories',
      title: 'The Wedding Stories',
      category: 'Weddings',
      type: 'weddings',
      image: '/assets/images/services/weddings.jpg',
      alt: 'A wedding scene captured in warm cinematic light.',
      layout: 'photography-card--wide',
    },
    {
      id: 'human-stories',
      title: 'Human Stories',
      category: 'Portraits & Lifestyle',
      type: 'portraits',
      image: '/assets/images/portfolio/portraits/human-stories.jpg',
      alt: 'An intimate editorial portrait.',
      layout: 'photography-card--portrait',
    },
    {
      id: 'ember-edit',
      title: 'The Ember Edit',
      category: 'Fashion & Editorial',
      type: 'fashion',
      image: '/assets/images/portfolio/fashion/ember-edit.jpg',
      alt: 'A fashion editorial portrait.',
      layout: 'photography-card--portrait',
    },
  ],
}
