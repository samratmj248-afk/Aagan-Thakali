export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const hostname = new URL(siteUrl).hostname;
const isPreviewHost =
  hostname === "localhost" ||
  hostname === "127.0.0.1" ||
  hostname === "::1" ||
  hostname.endsWith(".ngrok-free.app") ||
  hostname.endsWith(".ngrok.app") ||
  hostname.endsWith(".ngrok.io") ||
  hostname.endsWith(".example");

export const siteIsIndexable = !isPreviewHost;
