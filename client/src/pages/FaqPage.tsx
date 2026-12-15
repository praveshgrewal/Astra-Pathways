import React, { useState, useEffect, useCallback } from 'react';
import { Search, HelpCircle, ChevronDown, ChevronUp, MessageSquare, X, AlertCircle } from 'lucide-react';
import { api } from '../services/api';
import { FAQ } from '../types';

interface FaqPageProps {
  onOpenAdvisorModal: () => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({ onOpenAdvisorModal }) => {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [submittedSearch, setSubmittedSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [openId, setOpenId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const categories = [
    'All',
    'Programs',
    'Admissions',
    'Curriculum',
    'Learning Support',
    'Projects',
    'Career Guidance',
    'General Queries'
  ];

  const fetchFaqs = useCallback(() => {
    setLoading(true);
    setLoadError('');
    api.getFaqs({
      category: selectedCategory !== 'All' ? selectedCategory : undefined,
      search: submittedSearch.trim() || undefined
    })
      .then(res => {
        if (res.success && res.faqs) {
          setFaqs(res.faqs);
          setOpenId(res.faqs.length > 0 ? res.faqs[0].id : null);
        } else {
          setLoadError('Unable to load frequently asked questions right now.');
        }
      })
      .catch(err => {
        console.error(err);
        setLoadError('Unable to load frequently asked questions right now.');
      })
      .finally(() => setLoading(false));
  }, [selectedCategory, submittedSearch]);

  useEffect(() => {
    fetchFaqs();
  }, [fetchFaqs]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedSearch(searchQuery);
  };

  const resetSearch = () => {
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
              Frequently asked questions
            </h1>
            <p className="lead text-ink-2">
              Common questions on curricula, lab projects, admissions, and career services.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="max-w-xl pt-3 flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                <input
                  type="text"
                  aria-label="Search questions"
                  placeholder="Search questions (e.g. prerequisites, projects, mentorship)"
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
                    aria-label="Clear FAQ search"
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

      {/* Main Content */}
      <div className="container-shell pt-10 space-y-10">
        {/* Category Pills */}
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

        {/* FAQ Accordion List */}
        {loading ? (
          <div className="space-y-4 max-w-4xl">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-20 rounded-[var(--radius-card)] bg-cotton border border-rule animate-pulse" />
            ))}
          </div>
        ) : loadError ? (
          <div className="text-center py-16 stock-surface p-8 max-w-md" role="alert">
            <AlertCircle className="w-10 h-10 text-error mx-auto mb-3" aria-hidden="true" />
            <h2 className="text-base font-semibold text-ink">Unable to load questions</h2>
            <p className="text-sm text-ink-2 mt-1 mb-5">{loadError}</p>
            <button type="button" onClick={fetchFaqs} className="btn-ink">
              Try again
            </button>
          </div>
        ) : faqs.length === 0 ? (
          <div className="text-center py-16 stock-surface p-8 max-w-md">
            <HelpCircle className="w-10 h-10 text-muted mx-auto mb-3" aria-hidden="true" />
            <h2 className="text-base font-semibold text-ink">No questions found</h2>
            <p className="text-sm text-ink-2 mt-1 mb-5">Try a different search term or clear your category filter.</p>
            <button
              type="button"
              onClick={resetSearch}
              className="btn-ink"
            >
              Reset search
            </button>
          </div>
        ) : (
          <div className="max-w-4xl divide-y divide-rule border-t border-b border-rule bg-cotton px-4 sm:px-6 rounded-[var(--radius-card)] border-x">
            {faqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="w-full text-left py-5 flex items-center justify-between gap-4 font-semibold text-base text-ink hover:text-accent-2 transition-colors min-h-[48px]"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                  >
                    <span className="flex flex-wrap items-center gap-3">
                      <span className="text-xs font-medium text-accent-2 bg-paper-2 px-2.5 py-0.5 rounded-[var(--radius-input)] border border-rule">
                        {faq.category}
                      </span>
                      <span>{faq.question}</span>
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-accent-2 shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-muted shrink-0" aria-hidden="true" />
                    )}
                  </button>

                  {isOpen && (
                    <div id={`faq-panel-${faq.id}`} className="pb-6 pt-1 text-sm text-ink-2 leading-relaxed max-w-[65ch]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Still Have Questions Box */}
        <div className="max-w-4xl p-6 sm:p-8 rounded-[var(--radius-stock)] board-surface flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="text-xl font-semibold text-board-type">Still have questions?</h2>
            <p className="text-sm text-board-muted max-w-lg">
              Our academic advisors can guide you through course selection, syllabus reviews, and lab prerequisites.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAdvisorModal}
            className="btn-board shrink-0 whitespace-nowrap"
          >
            <MessageSquare className="w-4 h-4 text-board-type" aria-hidden="true" />
            <span>Speak with an advisor</span>
          </button>
        </div>
      </div>
    </div>
  );
};
