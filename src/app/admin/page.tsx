"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import Link from "next/link";

type Announcement = {
  id: string;
  title: string;
  body: string;
  createdAt: string;
};

type DashboardData = {
  announcements: Announcement[];
  subscriberCount: number;
  pushReady: boolean;
};

type Delivery = {
  configured: boolean;
  sent: number;
  failed: number;
  message?: string;
};

type ApiError = { error?: string };

export default function AdminPage() {
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [checking, setChecking] = useState(true);
  const [password, setPassword] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");

  const refreshDashboard = useCallback(async () => {
    const response = await fetch("/api/admin/announcements", { cache: "no-store" });
    const result = (await response.json()) as DashboardData & ApiError;
    if (response.status === 401) {
      setDashboard(null);
      setError("");
      return;
    }
    if (!response.ok) {
      setDashboard(null);
      setError(result.error ?? "Could not load the dashboard.");
      return;
    }
    setDashboard(result);
    setError("");
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/announcements", { cache: "no-store" })
      .then(async (response) => ({
        response,
        result: (await response.json()) as DashboardData & ApiError,
      }))
      .then(({ response, result }) => {
        if (!active) return;
        if (response.status === 401) {
          setDashboard(null);
          return;
        }
        if (!response.ok) {
          setError(result.error ?? "Could not load the dashboard.");
          return;
        }
        setDashboard(result);
      })
      .catch((cause: unknown) => {
        if (active) {
          setError(cause instanceof Error ? cause.message : "Could not load the dashboard.");
        }
      })
      .finally(() => {
        if (active) setChecking(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");

    try {
      const response = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const result = (await response.json()) as ApiError;
      if (!response.ok) throw new Error(result.error ?? "Could not sign in.");
      setPassword("");
      await refreshDashboard();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not sign in.");
    } finally {
      setBusy(false);
    }
  }

  async function publishAnnouncement(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setFeedback("");

    try {
      const response = await fetch("/api/admin/announcements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, body }),
      });
      const result = (await response.json()) as {
        announcement?: Announcement;
        delivery?: Delivery;
        error?: string;
      };
      if (!response.ok) throw new Error(result.error ?? "Could not publish the announcement.");
      const announcement = result.announcement;
      const delivery = result.delivery;
      if (!announcement || !delivery) {
        throw new Error("The server returned an incomplete publish result.");
      }

      setTitle("");
      setBody("");
      setDashboard((current) =>
        current
          ? {
              ...current,
              announcements: [announcement, ...current.announcements].slice(0, 50),
            }
          : current,
      );

      if (!delivery.configured) {
        setFeedback("Published on the website. Browser push is not configured yet.");
      } else if (delivery.failed > 0) {
        setFeedback(
          `Published on the website; ${delivery.sent} push sent and ${delivery.failed} failed. Check the server logs.`,
        );
      } else if (delivery.sent === 0) {
        setFeedback("Published on the website. No visitors have opted in to push yet.");
      } else {
        setFeedback(`Published and sent to ${delivery.sent} opted-in visitor${delivery.sent === 1 ? "" : "s"}.`);
      }
      await refreshDashboard();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not publish the announcement.");
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string) {
    setBusy(true);
    setError("");
    setFeedback("");

    try {
      const response = await fetch(`/api/admin/announcements/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      const result = (await response.json()) as ApiError;
      if (!response.ok) throw new Error(result.error ?? "Could not remove the announcement.");
      setDashboard((current) =>
        current
          ? {
              ...current,
              announcements: current.announcements.filter((item) => item.id !== id),
            }
          : current,
      );
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not remove the announcement.");
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/admin/auth", { method: "DELETE" });
      if (!response.ok) throw new Error("Could not sign out.");
      setDashboard(null);
      setFeedback("");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not sign out.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="admin-page">
      <div className="admin-shell">
        <header className="admin-topbar">
          <Link className="brand" href="/" aria-label="Aagan Thakali home">
            <span className="brand-mark" aria-hidden="true">A</span>
            <span className="brand-copy">
              <strong>AAGAN</strong>
              <span>THAKALI · DASHBOARD</span>
            </span>
          </Link>
          <Link className="admin-home-link" href="/">← Back to website</Link>
        </header>

        <section className="admin-card">
          <p className="eyebrow"><span /> AAGAN THAKALI · ADMIN</p>
          <h1>{dashboard ? "Your dashboard." : "Welcome back."}</h1>
          <p className="admin-intro">
            Publish an update to the website and send it as a browser notification
            to guests who opted in.
          </p>

          {checking ? (
            <p className="admin-empty" role="status">Checking dashboard access…</p>
          ) : !dashboard ? (
            <form className="admin-login-form" onSubmit={signIn}>
              <div className="admin-field">
                <label htmlFor="admin-password">ADMIN PASSWORD</label>
                <input
                  autoComplete="current-password"
                  id="admin-password"
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  type="password"
                  value={password}
                />
              </div>
              <button className="button button-dark admin-submit" disabled={busy} type="submit">
                {busy ? "Signing in…" : "Sign in"} <span aria-hidden="true">↗</span>
              </button>
            </form>
          ) : (
            <>
              <div className="admin-section-title">
                <h2>Send an update</h2>
                <button className="admin-link-button" disabled={busy} onClick={signOut} type="button">
                  Sign out
                </button>
              </div>
              <div className="admin-status" aria-label="Notification status">
                <span className="status-pill">
                  {dashboard.subscriberCount} opted-in {dashboard.subscriberCount === 1 ? "visitor" : "visitors"}
                </span>
                <span className={`status-pill ${dashboard.pushReady ? "" : "status-pill-warning"}`}>
                  {dashboard.pushReady ? "Browser push configured" : "Browser push needs VAPID setup"}
                </span>
              </div>

              <form className="announcement-form" onSubmit={publishAnnouncement}>
                <div className="admin-field">
                  <label htmlFor="announcement-title">ANNOUNCEMENT TITLE</label>
                  <input
                    id="announcement-title"
                    maxLength={80}
                    onChange={(event) => setTitle(event.target.value)}
                    placeholder="A new Far-West special is here"
                    required
                    value={title}
                  />
                </div>
                <div className="admin-field">
                  <label htmlFor="announcement-body">MESSAGE · UP TO 280 CHARACTERS</label>
                  <textarea
                    id="announcement-body"
                    maxLength={280}
                    onChange={(event) => setBody(event.target.value)}
                    placeholder="Tell guests what’s new at Aagan."
                    required
                    value={body}
                  />
                </div>
                <button className="button button-dark admin-submit" disabled={busy} type="submit">
                  {busy ? "Publishing…" : "Publish update"} <span aria-hidden="true">↗</span>
                </button>
              </form>

              <div className="admin-section-title">
                <h2>Recent updates</h2>
              </div>
              {dashboard.announcements.length === 0 ? (
                <p className="admin-empty">No announcements yet. Your published updates will appear here.</p>
              ) : (
                <ul className="admin-announcement-list">
                  {dashboard.announcements.map((announcement) => (
                    <li className="admin-announcement-item" key={announcement.id}>
                      <div>
                        <h3>{announcement.title}</h3>
                        <p>{announcement.body}</p>
                        <time dateTime={announcement.createdAt}>
                          {new Intl.DateTimeFormat("en-NP", {
                            dateStyle: "medium",
                            timeStyle: "short",
                          }).format(new Date(announcement.createdAt))}
                        </time>
                      </div>
                      <button
                        className="admin-delete"
                        disabled={busy}
                        onClick={() => remove(announcement.id)}
                        type="button"
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              <p className="admin-note">
                Website announcements are visible to everyone. Browser push is
                delivered only to visitors who subscribed; HTTPS and valid VAPID
                keys are required for delivery.
              </p>
            </>
          )}

          {error && <p className="admin-feedback" role="alert">{error}</p>}
          {feedback && <p className="admin-feedback admin-success" role="status">{feedback}</p>}
        </section>
      </div>
    </main>
  );
}
