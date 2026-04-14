export const projects = [
  {
    slug: 'altamount-road-residence',
    title: 'Residence at Altamount Road',
    location: 'Kolkata, India',
    category: 'Residential',
    year: '2025',
    imageBg: 'project-bg-1' // Maps to CSS class for mock gradients (Linear Gradient #1)
  },
  {
    slug: 'golf-links-penthouse',
    title: 'Golf Links Penthouse',
    location: 'New Delhi, India',
    category: 'Residential',
    year: '2024',
    imageBg: 'project-bg-2' // Maps to Linear Gradient #2
  },
  {
    slug: 'palm-residence',
    title: 'Palm Residence',
    location: 'Dubai, UAE',
    category: 'Residential',
    year: '2024',
    imageBg: 'project-bg-3' // Maps to Linear Gradient #3
  },
  {
    slug: 'bk-commercial-hq',
    title: 'BK Commercial HQ',
    location: 'Kolkata, India',
    category: 'Commercial',
    year: '2023',
    imageBg: 'project-bg-1'
  },
  {
    slug: 'mayfair-townhouse',
    title: 'Mayfair Townhouse',
    location: 'London, UK',
    category: 'Residential',
    year: '2023',
    imageBg: 'project-bg-2'
  },
  {
    slug: 'k-cafe-boutique',
    title: 'K Café & Boutique',
    location: 'Singapore',
    category: 'Hospitality',
    year: '2022',
    imageBg: 'project-bg-3'
  }
];

export function getProjectBySlug(slug) {
  return projects.find(project => project.slug === slug);
}
