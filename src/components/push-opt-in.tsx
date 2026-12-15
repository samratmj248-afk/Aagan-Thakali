"use client";

import { useEffect, useState } from "react";

function decodeApplicationServerKey(value: string) {
  const padded = value + "=".repeat((4 - (value.length % 4)) % 4);
  const binary = window.atob(padded.replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

export function PushOptIn() {
  const [subscribed, setSubscribed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    navigator.serviceWorker
      .register("/sw.js", { scope: "/" })
      .then(async (registration) => {
        const subscription = await registration.pushManager.getSubscription();
        if (subscription) setSubscribed(true);
      })
      .catch((error: unknown) => {
        console.error("Could not register the Aagan service worker.", error);
      });
  }, []);

  async function subscribe() {
    setBusy(true);
    setMessage("");

    try {
      if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
        throw new Error("Push notifications are not supported in this browser.");
      }

      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        throw new Error("Notifications are off. You can enable them in browser settings.");
      }

      const keyResponse = await fetch("/api/push/key", { cache: "no-store" });
      const keyData = (await keyResponse.json()) as { publicKey?: string; error?: string };
      if (!keyResponse.ok || !keyData.publicKey) {
        throw new Error(keyData.error ?? "Push notifications are not configured yet.");
      }

      const registration = await navigator.serviceWorker.ready;
      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: decodeApplicationServerKey(keyData.publicKey),
      });
      const response = await fetch("/api/push/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(subscription.toJSON()),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) {
        throw new Error(result.error ?? "Could not save your notification preference.");
      }

      setSubscribed(true);
      setMessage("You’re subscribed. We’ll only send occasional Aagan updates.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not enable notifications.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="push-opt-in">
      <button
        className="button button-outline-light"
        type="button"
        onClick={subscribe}
        disabled={busy || subscribed}
      >
        {subscribed ? "Notifications enabled" : busy ? "One moment…" : "Get Aagan updates"}
        <span aria-hidden="true">{subscribed ? "✓" : "↗"}</span>
      </button>
      <p className="push-message" role="status" aria-live="polite">
        {message}
      </p>
    </div>
  );
}
