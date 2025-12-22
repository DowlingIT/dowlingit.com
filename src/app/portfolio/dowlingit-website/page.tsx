import type { Metadata } from "next";
import { TechTags } from "@/types/portfolio";

// Portfolio metadata for this project
export const portfolioData = {
  id: 'dowlingit-website',
  title: 'Dowling IT Website',
  shortDescription: 'Modern Next.js website with TypeScript, Tailwind CSS, and Docker deployment',
  tags: [
    TechTags.NEXTJS,
    TechTags.REACT,
    TechTags.TYPESCRIPT,
    TechTags.TAILWIND,
    TechTags.DOCKER,
    TechTags.AWS,
    TechTags.DEVOPS,
  ],
  category: 'web' as const,
  year: 2025,
  featured: true,
};

export const metadata: Metadata = {
  title: "Dowling IT Website - Portfolio | Dowling IT",
  description: "Modern Next.js website with TypeScript, Tailwind CSS, and Docker deployment for Dowling IT consulting services.",
};

export default function DowlingITWebsitePortfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-6 py-16">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Dowling IT Website
          </h1>
          <p className="text-xl text-slate-600">
            Modern web presence built with Next.js, TypeScript, and Tailwind CSS
          </p>
        </div>

        {/* Project Overview */}
        <section className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Project Overview</h2>
          <p className="text-slate-700 mb-4">
            A complete redesign and modernization of the Dowling IT corporate website, 
            transitioning from static HTML to a modern React-based application using Next.js 13+ 
            with the App Router architecture.
          </p>
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">Technologies Used</h3>
              <ul className="list-disc list-inside text-slate-700 space-y-1">
                <li>Next.js 13+ (App Router)</li>
                <li>TypeScript</li>
                <li>Tailwind CSS</li>
                <li>React Server Components</li>
                <li>Docker & Docker Compose</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">Key Features</h3>
              <ul className="list-disc list-inside text-slate-700 space-y-1">
                <li>SEO optimized with Metadata API</li>
                <li>Responsive design</li>
                <li>Fast performance with static generation</li>
                <li>Structured data (Schema.org)</li>
                <li>Containerized deployment</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Technical Details */}
        <section className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Technical Implementation</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Architecture</h3>
              <p className="text-slate-700">
                Built using Next.js 13+ App Router with React Server Components for optimal performance. 
                The application uses TypeScript for type safety and Tailwind CSS for a modern, 
                utility-first styling approach.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Development Environment</h3>
              <p className="text-slate-700">
                Docker-based development environment with hot-reload capabilities using volume mounts. 
                Production builds use multi-stage Docker builds with build arguments to control 
                development vs production configurations.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Deployment Strategy</h3>
              <p className="text-slate-700">
                Configured for multiple deployment targets including Vercel (optimized for Next.js) 
                and AWS Elastic Beanstalk (using Docker containers). The flexible Docker setup 
                allows for consistent environments across development and production.
              </p>
            </div>
          </div>
        </section>

        {/* Challenges & Solutions */}
        <section className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Challenges & Solutions</h2>
          
          <div className="space-y-4">
            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="font-semibold text-slate-900 mb-1">Migration from Static HTML</h3>
              <p className="text-slate-700">
                Converted traditional HTML markup to React components while maintaining SEO benefits 
                using Next.js Metadata API and structured data.
              </p>
            </div>

            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="font-semibold text-slate-900 mb-1">Development Workflow</h3>
              <p className="text-slate-700">
                Implemented Docker-based development environment with bind mounts for hot-reload 
                while supporting production builds that embed the application files.
              </p>
            </div>

            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="font-semibold text-slate-900 mb-1">Multi-Platform Deployment</h3>
              <p className="text-slate-700">
                Configured build arguments and deployment scripts to support both Vercel's 
                optimized Next.js hosting and traditional Docker-based deployment on AWS.
              </p>
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Results</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">100%</div>
              <div className="text-slate-700">TypeScript Coverage</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">Modern</div>
              <div className="text-slate-700">Tech Stack</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">SEO</div>
              <div className="text-slate-700">Optimized</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
