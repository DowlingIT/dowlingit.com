'use client';

import { useState } from 'react';
import { portfolioItems, getAllTags, filterByTags } from '@/data/portfolio';
import type { PortfolioMetadata } from '@/types/portfolio';

/**
 * Portfolio Filter Component
 * 
 * This is a demo component showing how the portfolio filtering will work.
 * You can integrate this into your main page later.
 */
export default function PortfolioFilter() {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const allTags = getAllTags();
  const filteredItems = filterByTags(selectedTags);

  const toggleTag = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const clearFilters = () => {
    setSelectedTags([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-16">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-bold text-slate-900 mb-8">Portfolio</h1>

        {/* Tag Filter Section */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-slate-900">Filter by Technology</h2>
            {selectedTags.length > 0 && (
              <button
                onClick={clearFilters}
                className="text-sm text-blue-600 hover:text-blue-800 font-medium"
              >
                Clear all
              </button>
            )}
          </div>

          {/* Tag Buttons */}
          <div className="flex flex-wrap gap-2">
            {allTags.map(tag => {
              const isSelected = selectedTags.includes(tag);
              return (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    isSelected
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>

          {/* Selected Tags Display */}
          {selectedTags.length > 0 && (
            <div className="mt-4 pt-4 border-t border-slate-200">
              <p className="text-sm text-slate-600 mb-2">
                Showing {filteredItems.length} project{filteredItems.length !== 1 ? 's' : ''} matching:
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedTags.map(tag => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800"
                  >
                    {tag}
                    <button
                      onClick={() => toggleTag(tag)}
                      className="ml-2 hover:text-blue-900"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Portfolio Items Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map(item => (
            <PortfolioCard key={item.id} item={item} />
          ))}
        </div>

        {/* No Results */}
        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-600 text-lg">
              No projects found matching the selected tags.
            </p>
            <button
              onClick={clearFilters}
              className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// Portfolio Card Component
function PortfolioCard({ item }: { item: PortfolioMetadata }) {
  return (
    <a
      href={item.slug}
      className="block bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
    >
      {/* Thumbnail placeholder */}
      <div className="h-48 bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
        <span className="text-white text-2xl font-bold">{item.title}</span>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
          {item.featured && (
            <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
              Featured
            </span>
          )}
        </div>

        <p className="text-slate-600 mb-4">{item.shortDescription}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1">
          {item.tags.slice(0, 4).map(tag => (
            <span
              key={tag}
              className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded"
            >
              {tag}
            </span>
          ))}
          {item.tags.length > 4 && (
            <span className="text-xs text-slate-500 px-2 py-1">
              +{item.tags.length - 4} more
            </span>
          )}
        </div>

        <div className="mt-4 text-sm text-slate-500">
          {item.category} • {item.year}
        </div>
      </div>
    </a>
  );
}
