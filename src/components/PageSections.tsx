import type { ReactNode } from 'react';

interface SectionProps {
  id?: string;
  title: string;
  children: ReactNode;
  className?: string;
}

/**
 * Reusable section component with consistent styling
 */
export function Section({ id, title, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`bg-white rounded-lg shadow p-8 mb-12 ${className}`}>
      <h2 className="text-3xl font-bold text-[#2c3e50] border-b-4 border-[#3498db] pb-2 mb-6">
        {title}
      </h2>
      {children}
    </section>
  );
}

interface ServiceCardProps {
  title: string;
  description: string;
}

/**
 * Service card component for the services section
 */
export function ServiceCard({ title, description }: ServiceCardProps) {
  return (
    <div className="service-card bg-[#f8f9fa] p-6 rounded border-l-4 border-[#3498db]">
      <h3 className="text-xl font-bold text-[#2c3e50] mb-2">{title}</h3>
      <p>{description}</p>
    </div>
  );
}

interface ContentGridProps {
  children: ReactNode;
  columns?: 2 | 3;
}

/**
 * Responsive grid for content cards
 */
export function ContentGrid({ children, columns = 2 }: ContentGridProps) {
  const gridCols = columns === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2';
  return (
    <div className={`grid grid-cols-1 ${gridCols} gap-8 mt-8`}>
      {children}
    </div>
  );
}

interface ContentBlockProps {
  title: string;
  children: ReactNode;
  className?: string;
}

/**
 * Content block with title for grid layouts
 */
export function ContentBlock({ title, children, className = '' }: ContentBlockProps) {
  return (
    <div className={className}>
      <h3 className="font-bold text-lg mb-2">{title}</h3>
      {children}
    </div>
  );
}

interface TechTagsProps {
  tags: string[];
}

/**
 * Technology tags display
 */
export function TechTags({ tags }: TechTagsProps) {
  return (
    <div className="flex flex-wrap gap-2 mt-8">
      {tags.map((tech) => (
        <span
          key={tech}
          className="bg-[#3498db] text-white px-3 py-1 rounded-full text-sm"
        >
          {tech}
        </span>
      ))}
    </div>
  );
}

interface CalloutBannerProps {
  title: string;
  description: string;
  icon?: string;
  gradient?: string;
}

/**
 * Eye-catching callout banner
 */
export function CalloutBanner({ 
  title, 
  description, 
  icon = '🚀',
  gradient = 'from-[#f39c12] to-[#e67e22]'
}: CalloutBannerProps) {
  return (
    <div className={`bg-gradient-to-r ${gradient} text-white rounded-lg p-8 text-center mb-12`}>
      <h3 className="text-2xl font-bold mb-2">{icon} {title}</h3>
      <p>{description}</p>
    </div>
  );
}
