import "server-only";

import Database from "better-sqlite3";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

export type Announcement = {
  id: string;
  title: string;
  body: string;
  createdAt: string;
};

type StoredSubscription = {
  endpoint: string;
  subscriptionJson: string;
};

const globalDatabase = globalThis as typeof globalThis & {
  aaganDatabase?: Database.Database;
};

function createDatabase() {
  const directory = join(process.cwd(), "data");
  mkdirSync(directory, { recursive: true });

  const database = new Database(join(directory, "aagan.sqlite"));
  database.pragma("journal_mode = WAL");
  database.pragma("foreign_keys = ON");
  database.exec(`
    CREATE TABLE IF NOT EXISTS announcements (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      body TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS push_subscriptions (
      endpoint TEXT PRIMARY KEY,
      subscription_json TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS announcements_created_at
      ON announcements(created_at DESC);
  `);
  return database;
}

export const database = globalDatabase.aaganDatabase ?? createDatabase();
globalDatabase.aaganDatabase = database;

const selectAnnouncements = database.prepare(`
  SELECT id, title, body, created_at AS createdAt
  FROM announcements
  ORDER BY created_at DESC
  LIMIT ?
`);

const selectPushSubscriptions = database.prepare(`
  SELECT endpoint, subscription_json AS subscriptionJson
  FROM push_subscriptions
`);

const insertAnnouncement = database.prepare(`
  INSERT INTO announcements (id, title, body, created_at)
  VALUES (@id, @title, @body, @createdAt)
`);

const deleteAnnouncement = database.prepare(
  "DELETE FROM announcements WHERE id = ?",
);

const upsertPushSubscription = database.prepare(`
  INSERT INTO push_subscriptions (endpoint, subscription_json, created_at)
  VALUES (@endpoint, @subscriptionJson, @createdAt)
  ON CONFLICT(endpoint) DO UPDATE SET
    subscription_json = excluded.subscription_json,
    created_at = excluded.created_at
`);

const deletePushSubscription = database.prepare(
  "DELETE FROM push_subscriptions WHERE endpoint = ?",
);

const countPushSubscriptions = database.prepare(
  "SELECT COUNT(*) AS count FROM push_subscriptions",
);

export function getAnnouncements(limit = 50) {
  return selectAnnouncements.all(limit) as Announcement[];
}

export function getPushSubscriptions() {
  return selectPushSubscriptions.all() as StoredSubscription[];
}

export function createAnnouncement(announcement: Announcement) {
  insertAnnouncement.run(announcement);
}

export function removeAnnouncement(id: string) {
  return deleteAnnouncement.run(id).changes > 0;
}

export function savePushSubscription(
  endpoint: string,
  subscription: unknown,
) {
  upsertPushSubscription.run({
    endpoint,
    subscriptionJson: JSON.stringify(subscription),
    createdAt: new Date().toISOString(),
  });
}

export function removePushSubscription(endpoint: string) {
  deletePushSubscription.run(endpoint);
}

export function getPushSubscriptionCount() {
  return (countPushSubscriptions.get() as { count: number }).count;
}
