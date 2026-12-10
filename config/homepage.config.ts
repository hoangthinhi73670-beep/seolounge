/**
 * Homepage configuration (generated per site)
 */
export const homepageConfig = {
  modules: {
    hero: true,
    featured: true,
    destinations: true,
    timeline: true,
    guides: true,
    latest: true,
    newsletter: true,
  },

  limits: {
    hero: 3,
    featured: 3,
    destinations: 6,
    guides: 4,
    itineraries: 6,
    latest: 9,
    timelineItems: 7,
  },

  categoryMapping: {
    destinations: ["seo-tool","review"],
    guides: ["seo","guide","algorithm"],
  },

  autoDetection: {
    itineraryKeywords: ['itinerary', 'day trip', 'plan', 'checklist'],
    priceKeywords: ['price', 'deal', 'comparison', 'tracker'],
    guideKeywords: ['guide', 'how to', 'tips', 'tutorial'],
  },

  copy: {
    heroSubtitle: 'Rank Higher, Work Smarter',
    heroFallbackDescription: 'SEO guides and tool reviews without the snake oil.',
    heroCtaText: 'Read The Guide',

    featuredEyebrow: 'SERP',
    featuredTitle: 'Essential Reading',

    destinationsEyebrow: 'Tools',
    destinationsTitle: 'SEO Tool Reviews',
    destinationsSubtitle: 'The tools behind the rankings, compared',

    guidesEyebrow: 'Learn',
    guidesTitle: 'SEO Guides',

    latestEyebrow: 'Fresh',
    latestTitle: 'Latest SEO Articles',

    emptyStateTitle: 'Indexing',
    emptyStateDescription: 'New guides are being indexed — back shortly.',

    newsletterTitle: 'The SERP Brief',
    newsletterDescription: 'Guides and tool reviews, no snake oil',
  },
};
