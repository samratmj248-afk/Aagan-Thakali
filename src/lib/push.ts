import "server-only";

import {
  sendNotification,
  setVapidDetails,
  type PushSubscription,
} from "web-push";
import {
  getPushSubscriptions,
  removePushSubscription,
} from "@/lib/database";

export function pushConfigurationReady() {
  const subject = process.env.VAPID_SUBJECT;
  return Boolean(
    process.env.VAPID_PUBLIC_KEY &&
      process.env.VAPID_PRIVATE_KEY &&
      subject &&
      (subject.startsWith("mailto:") || subject.startsWith("https://")),
  );
}

export function getVapidPublicKey() {
  return process.env.VAPID_PUBLIC_KEY;
}

export async function sendAnnouncementPush(announcement: {
  id: string;
  title: string;
  body: string;
}) {
  if (!pushConfigurationReady()) {
    return {
      configured: false,
      sent: 0,
      failed: 0,
      message: "VAPID push credentials are not configured.",
    };
  }

  const subject = process.env.VAPID_SUBJECT;
  const publicKey = process.env.VAPID_PUBLIC_KEY;
  const privateKey = process.env.VAPID_PRIVATE_KEY;
  if (!subject || !publicKey || !privateKey) {
    throw new Error("VAPID push credentials are incomplete.");
  }
  setVapidDetails(subject, publicKey, privateKey);

  const subscriptions = getPushSubscriptions();
  const results = await Promise.allSettled(
    subscriptions.map(({ subscriptionJson }) =>
      sendNotification(
        JSON.parse(subscriptionJson) as PushSubscription,
        JSON.stringify({
          id: announcement.id,
          title: announcement.title,
          body: announcement.body,
          url: "/",
        }),
        { TTL: 60 * 60 * 24 },
      ),
    ),
  );

  let sent = 0;
  let failed = 0;
  results.forEach((result, index) => {
    if (result.status === "fulfilled") {
      sent += 1;
      return;
    }

    failed += 1;
    const reason: unknown = result.reason;
    const statusCode =
      typeof reason === "object" &&
      reason !== null &&
      "statusCode" in reason &&
      typeof reason.statusCode === "number"
        ? reason.statusCode
        : undefined;

    if (statusCode === 404 || statusCode === 410) {
      removePushSubscription(subscriptions[index].endpoint);
      failed -= 1;
      return;
    }

    console.error("Aagan push delivery failed.", { statusCode });
  });

  return { configured: true, sent, failed };
}
