import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft, Clock, Share2, Tag,
  Check, ArrowRight, AlertCircle
} from 'lucide-react';
import { api } from '../services/api';
import { Blog } from '../types';
import { applyDocumentSeo, formatBlogSeo } from '../utils/seo';

export const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [related, setRelated] = useState<Blog[]>([]);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    api.getBlog(slug)
      .then(res => {
        if (res.success && res.blog) {
          setBlog(res.blog);
          applyDocumentSeo(formatBlogSeo(res.blog));
          api.getBlogs({ category: res.blog.category })
            .then(relRes => {
              if (relRes.success) {
                setRelated(relRes.blogs.filter((b: Blog) => b.slug !== slug).slice(0, 2));
              }
            })
            .catch(() => {});
        }
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [slug]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-paper py-24 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-9 h-9 border-2 border-accent-2 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm font-medium text-muted">Loading guide…</p>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-paper py-24 flex items-center justify-center px-4">
        <div className="text-center stock-surface p-8 max-w-md mx-auto">
          <AlertCircle className="w-10 h-10 text-error mx-auto mb-3" aria-hidden="true" />
          <h2 className="text-xl font-semibold text-ink">Article not found</h2>
          <p className="text-sm text-ink-2 mt-2 mb-6">The article you requested could not be located.</p>
          <Link to="/resources" className="btn-ink">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Return to resources</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper text-ink pb-24">
      {/* Header Banner */}
      <section className="board-surface py-14 sm:py-20">
        <div className="container-shell">
          <div className="max-w-3xl space-y-6">
            <Link
              to="/resources"
              className="inline-flex items-center gap-2 text-sm font-medium text-board-muted hover:text-board-type transition-colors no-underline"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to resources &amp; articles</span>
            </Link>

            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-board-type bg-board-2 px-3 py-1 rounded-[var(--radius-input)] border border-board-rule">
                {blog.category}
              </span>
              <span className="flex items-center gap-1.5 text-xs text-board-muted num">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{blog.read_time}</span>
              </span>
            </div>

            <h1 className="text-board-type">{blog.title}</h1>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-board-rule text-xs text-board-muted">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-[var(--radius-card)] bg-board-2 border border-board-rule flex items-center justify-center font-medium text-board-type text-sm">
                  {blog.author_name.charAt(0)}
                </div>
                <div>
                  <span className="block font-medium text-board-type">{blog.author_name}</span>
                  <span>{blog.author_role}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyLink}
                className="min-h-[40px] px-3.5 py-2 rounded-[var(--radius-input)] bg-board-2 border border-board-rule hover:bg-board text-board-type transition-colors flex items-center gap-1.5 font-medium"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[var(--color-diff-add-ink)]" aria-hidden="true" /> : <Share2 className="w-3.5 h-3.5" aria-hidden="true" />}
                <span>{copied ? 'Copied' : 'Share article'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <div className="container-shell pt-12">
        <div className="max-w-3xl">
          <article className="stock-surface p-6 sm:p-12 space-y-8">
            <div className="p-5 border-l-2 border-accent-2 bg-paper-2/60 text-base text-ink-2 leading-relaxed">
              “{blog.summary}”
            </div>

            <div className="max-w-[65ch] text-base text-ink-2 leading-relaxed space-y-6">
              {blog.content.split('\n\n').map((paragraph, idx) => {
                if (paragraph.startsWith('### ')) {
                  return (
                    <h2 key={idx} className="text-xl font-semibold text-ink pt-4 pb-2 border-b border-rule">
                      {paragraph.replace('### ', '')}
                    </h2>
                  );
                }
                if (paragraph.startsWith('- ')) {
                  const items = paragraph.split('\n');
                  return (
                    <ul key={idx} className="space-y-2 pl-5 list-disc">
                      {items.map((it, iIdx) => (
                        <li key={iIdx}>{it.replace('- ', '')}</li>
                      ))}
                    </ul>
                  );
                }
                return (
                  <p key={idx} className="leading-[1.65]">
                    {paragraph}
                  </p>
                );
              })}
            </div>

            <div className="pt-8 border-t border-rule flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-muted mr-2 flex items-center gap-1">
                <Tag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Topics</span>
              </span>
              {blog.tags.map((tag, idx) => (
                <span key={idx} className="text-xs font-medium px-3 py-1 rounded-[var(--radius-input)] bg-paper-2 text-ink-2 border border-rule">
                  {tag}
                </span>
              ))}
            </div>
          </article>

          {related.length > 0 && (
            <div className="mt-14 pt-10 border-t border-rule">
              <h2 className="text-xl font-semibold text-ink mb-6">Related learning resources</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {related.map((rel) => (
                  <div key={rel.id} className="stock-surface p-6 flex flex-col justify-between">
                    <div>
                      <span className="text-xs font-medium text-accent-2">
                        {rel.category}
                      </span>
                      <h3 className="text-base font-semibold text-ink mt-1.5 mb-2 leading-snug">{rel.title}</h3>
                      <p className="text-xs sm:text-sm text-ink-2 line-clamp-2 leading-relaxed">{rel.summary}</p>
                    </div>
                    <Link
                      to={`/resources/${rel.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-accent-2 mt-4"
                    >
                      <span>Read guide</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
