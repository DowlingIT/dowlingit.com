import { PortfolioMetadata, TechTags } from '@/types/portfolio';

// Central registry of all portfolio items
export const portfolioItems: PortfolioMetadata[] = [
  {
    id: 'dowlingit-website',
    title: 'Dowling IT Website',
    shortDescription: 'Modern Next.js website with TypeScript, Tailwind CSS, and Docker deployment',
    slug: '/portfolio/dowlingit-website',
    tags: [
      TechTags.NEXTJS,
      TechTags.REACT,
      TechTags.TYPESCRIPT,
      TechTags.TAILWIND,
      TechTags.DOCKER,
      TechTags.AWS,
      TechTags.DEVOPS,
    ],
    category: 'web',
    year: 2025,
    featured: true,
    thumbnail: '/portfolio/dowlingit-website-thumb.png',
  },
  // Add more portfolio items here as you create them
];

// Helper function to get all unique tags across all portfolio items
export function getAllTags(): string[] {
  const tagSet = new Set<string>();
  portfolioItems.forEach(item => {
    item.tags.forEach(tag => tagSet.add(tag));
  });
  return Array.from(tagSet).sort();
}

// Helper function to filter portfolio items by tags
export function filterByTags(tags: string[]): PortfolioMetadata[] {
  if (tags.length === 0) return portfolioItems;
  
  return portfolioItems.filter(item =>
    tags.some(tag => item.tags.includes(tag))
  );
}

// Helper function to filter by category
export function filterByCategory(category: PortfolioMetadata['category']): PortfolioMetadata[] {
  return portfolioItems.filter(item => item.category === category);
}

// Helper function to get featured items
export function getFeaturedItems(): PortfolioMetadata[] {
  return portfolioItems.filter(item => item.featured);
}

// Helper function to get a specific portfolio item by ID
export function getPortfolioItem(id: string): PortfolioMetadata | undefined {
  return portfolioItems.find(item => item.id === id);
}
