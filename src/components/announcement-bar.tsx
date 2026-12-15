"use client";

import { useEffect, useState } from "react";

type Announcement = {
  id: string;
  title: string;
  body: string;
};

export function AnnouncementBar() {
  const [announcement, setAnnouncement] = useState<Announcement | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/announcements", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`Announcement request failed (${response.status})`);
        }
        return (await response.json()) as { announcements: Announcement[] };
      })
      .then(({ announcements }) => {
        if (active) setAnnouncement(announcements[0] ?? null);
      })
      .catch((error: unknown) => {
        console.error("Could not load Aagan announcements.", error);
      });

    return () => {
      active = false;
    };
  }, []);

  if (!announcement || dismissed) return null;

  return (
    <aside className="announcement-bar" aria-label="Restaurant announcement">
      <span className="announcement-star" aria-hidden="true">✳</span>
      <p><strong>{announcement.title}</strong> {announcement.body}</p>
      <button
        type="button"
        className="announcement-close"
        aria-label="Dismiss announcement"
        onClick={() => setDismissed(true)}
      >
        ×
      </button>
    </aside>
  );
}
