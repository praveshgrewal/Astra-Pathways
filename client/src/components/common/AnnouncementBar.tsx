import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { api } from '../../services/api';
import { Announcement } from '../../types';

export const AnnouncementBar: React.FC = () => {
  const [announcement, setAnnouncement] = useState<Announcement | null>(null);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    api.getAnnouncements(false)
      .then(res => {
        if (res.success && res.announcements && res.announcements.length > 0) {
          setAnnouncement(res.announcements[0]);
        }
      })
      .catch(() => {
        // Silently ignore if no announcement
      });
  }, []);

  if (!announcement || isDismissed) return null;

  return (
    <div className="bg-paper-2 border-b border-rule text-sm py-2.5">
      <div className="container-shell flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-x-2.5 gap-y-1 min-w-0">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-[var(--radius-input)] text-xs font-medium bg-cotton text-accent-2 border border-rule shrink-0">
            {announcement.badge}
          </span>
          <span className="sm:truncate text-ink">
            {announcement.title}
          </span>
          {announcement.link_url && (
            <Link
              to={announcement.link_url}
              className="inline-flex items-center gap-1 font-medium text-accent-2 hover:text-ink transition-colors link-draw shrink-0 whitespace-nowrap"
            >
              <span>View cohorts</span>
            </Link>
          )}
        </div>
        <button
          type="button"
          onClick={() => setIsDismissed(true)}
          className="text-muted hover:text-ink transition-colors p-2 rounded-[var(--radius-input)] shrink-0 min-w-[40px] min-h-[40px] flex items-center justify-center"
          aria-label="Dismiss announcement"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
