// Portfolio item metadata structure
export interface PortfolioMetadata {
  id: string;
  title: string;
  shortDescription: string;
  slug: string; // URL slug for the portfolio page
  tags: string[]; // Technology/domain tags for filtering
  category: 'enterprise' | 'scientific' | 'cloud' | 'web' | 'mobile' | 'other';
  year: number;
  featured: boolean;
  client?: string; // Optional client name (if public)
  thumbnail?: string; // Path to thumbnail image
}

// Technology/skill tags enum for consistency
export const TechTags = {
  // Frontend
  REACT: 'React',
  NEXTJS: 'Next.js',
  TYPESCRIPT: 'TypeScript',
  JAVASCRIPT: 'JavaScript',
  TAILWIND: 'Tailwind CSS',
  HTML: 'HTML',
  CSS: 'CSS',
  
  // Backend
  NODEJS: 'Node.js',
  DOTNET: '.NET',
  CSHARP: 'C#',
  PYTHON: 'Python',
  
  // Database
  SQL_SERVER: 'SQL Server',
  POSTGRESQL: 'PostgreSQL',
  MONGODB: 'MongoDB',
  MYSQL: 'MySQL',
  DATABASE: 'Database',
  
  // Cloud & Infrastructure
  AWS: 'AWS',
  AZURE: 'Azure',
  DOCKER: 'Docker',
  KUBERNETES: 'Kubernetes',
  TERRAFORM: 'Terraform',
  
  // Scientific/Domain
  LIMS: 'LIMS',
  LABORATORY: 'Laboratory',
  SCIENTIFIC: 'Scientific',
  HEALTHCARE: 'Healthcare',
  COMPLIANCE: 'Compliance',
  REGULATORY: 'Regulatory',
  
  // Architecture & Patterns
  MICROSERVICES: 'Microservices',
  API: 'API',
  REST: 'REST API',
  GRAPHQL: 'GraphQL',
  SERVERLESS: 'Serverless',
  
  // Other
  DEVOPS: 'DevOps',
  CI_CD: 'CI/CD',
  SECURITY: 'Security',
  PERFORMANCE: 'Performance',
  TESTING: 'Testing',
} as const;

export type TechTag = typeof TechTags[keyof typeof TechTags];
