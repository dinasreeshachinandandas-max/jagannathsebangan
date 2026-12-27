const OFFLINE_QUEUE_KEY = "JS_OFFLINE_DONATIONS_V1";

function queueOfflineDonation(payload) {
  const queue = JSON.parse(localStorage.getItem(OFFLINE_QUEUE_KEY) || "[]");
  queue.push({ ...payload, queuedAt: new Date().toISOString() });
  localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(queue));
}

async function flushOfflineQueue(submitFn) {
  if (!navigator.onLine) return;
  const queue = JSON.parse(localStorage.getItem(OFFLINE_QUEUE_KEY) || "[]");
  const remaining = [];
  for (const item of queue) {
    try {
      await submitFn(item);
    } catch (_) {
      remaining.push(item);
    }
  }
  localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(remaining));
}

window.addEventListener("online", () => {
  if (typeof window.submitDonationToBackend === "function") {
    flushOfflineQueue(window.submitDonationToBackend);
  }
});
