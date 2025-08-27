
import fetch from "node-fetch";

export async function sendSlackNotification(message) {
  const url = process.env.NOTIFY_SLACK_WEBHOOK_DEFAULT;
  if (!url) {
    console.warn("Slack webhook not configured");
    return;
  }
  await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: message }),
  });
}
