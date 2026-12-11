import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Search, BookOpen, Clock, Tag, User, X, AlertCircle } from 'lucide-react';
import { api } from '../services/api';
import { Blog } from '../types';

export const ResourcesPage: React.FC = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [submittedSearch, setSubmittedSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const categories = ['All', 'Career Guidance', 'Technology Explainers', 'Tutorials', 'Education'];

  const fetchBlogs = useCallback(() => {
    setLoading(true);
    setLoadError('');
    api.getBlogs({
      category: selectedCategory !== 'All' ? selectedCategory : undefined,
      search: submittedSearch.trim() || undefined
    })
      .then(res => {
        if (res.success) setBlogs(res.blogs);
        else setLoadError('Unable to load articles right now.');
      })
      .catch(err => {
        console.error(err);
        setLoadError('Unable to load articles right now. Please try again.');
      })
      .finally(() => setLoading(false));
  }, [selectedCategory, submittedSearch]);

  useEffect(() => {
    fetchBlogs();
  }, [fetchBlogs]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedSearch(searchQuery);
  };

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setSubmittedSearch('');
  };

  return (
    <div className="min-h-screen bg-paper text-ink pb-24">
      {/* Header Banner */}
      <section className="desk-surface border-b border-rule py-14 sm:py-20">
        <div className="container-shell">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-ink">
              Resources, tutorials &amp; insights
            </h1>
            <p className="lead text-ink-2">
              Architecture deep dives, technical tutorials, and roadmaps from Astra faculty.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearchSubmit} className="max-w-xl pt-3 flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                <input
                  type="text"
                  aria-label="Search articles"
                  placeholder="Search articles, roadmaps, or technical topics"
                  value={searchQuery}
                  onChange={(e) => {
                    const next = e.target.value;
                    setSearchQuery(next);
                    if (!next.trim() && submittedSearch) setSubmittedSearch('');
                  }}
                  className={`field-input pl-10 ${searchQuery ? 'pr-10' : ''}`}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSubmittedSearch('');
                    }}
                    aria-label="Clear article search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-muted hover:text-ink rounded-[var(--radius-input)] transition-colors"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
              <button type="submit" className="btn-ink shrink-0">
                Search
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="container-shell pt-10 space-y-10">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[40px] px-4 py-2 rounded-[var(--radius-input)] text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-accent text-accent-ink'
                  : 'bg-cotton text-ink-2 hover:bg-paper-2 border border-rule'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-80 rounded-[var(--radius-stock)] bg-cotton border border-rule animate-pulse" />
            ))}
          </div>
        ) : loadError ? (
          <div className="text-center py-16 stock-surface p-8 max-w-lg mx-auto" role="alert">
            <AlertCircle className="w-10 h-10 text-error mx-auto mb-3" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-ink">Unable to load articles</h2>
            <p className="text-sm text-ink-2 mt-2 mb-6">{loadError}</p>
            <button type="button" onClick={fetchBlogs} className="btn-ink">
              Try again
            </button>
          </div>
        ) : blogs.length === 0 ? (
          <div className="text-center py-20 stock-surface p-8 max-w-lg mx-auto">
            <BookOpen className="w-10 h-10 text-muted mx-auto mb-4" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-ink">No articles found</h2>
            <p className="text-sm text-ink-2 mt-2 mb-6">
              Adjust your search query or select a different category filter to view available guides.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="btn-ink"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((b) => (
              <article
                key={b.id}
                className="stock-surface flex flex-col justify-between overflow-hidden"
              >
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs text-muted">
                    <span className="font-medium text-accent-2 bg-paper-2 px-2.5 py-0.5 rounded-[var(--radius-input)] border border-rule">
                      {b.category}
                    </span>
                    <span className="flex items-center gap-1 num">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      {b.read_time}
                    </span>
                  </div>

                  <h2 className="text-xl font-semibold text-ink leading-snug">
                    <Link to={`/resources/${b.slug}`} className="no-underline hover:text-accent-2 transition-colors">
                      {b.title}
                    </Link>
                  </h2>

                  <p className="text-sm text-ink-2 leading-relaxed line-clamp-3">
                    {b.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {b.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="text-xs px-2 py-0.5 rounded-[var(--radius-input)] bg-paper-2 text-ink-2 border border-rule flex items-center gap-1">
                        <Tag className="w-2.5 h-2.5" aria-hidden="true" />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="px-6 py-4 bg-paper-2 border-t border-rule flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-muted">
                    <User className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="font-medium text-ink-2">{b.author_name}</span>
                  </div>
                  <Link
                    to={`/resources/${b.slug}`}
                    className="font-medium text-ink hover:text-accent-2 inline-flex items-center gap-1 transition-colors whitespace-nowrap"
                  >
                    <span>Read guide</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
