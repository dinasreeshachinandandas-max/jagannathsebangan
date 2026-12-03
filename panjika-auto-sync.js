ঐ(function (global) {
  const AUTO_SYNC_KEY = "panjika_1433_full_sync_v3";
  const SOURCES = [
    "./panjika-data.json",
    "https://raw.githubusercontent.com/dinasreeshachinandas-max/jagannathsebangan/main/panjika-data.json",
    "https://jagannathsebangan.vercel.app/panjika-data.json"
  ];

  function getCachedPayload() {
    try {
      const raw = localStorage.getItem(AUTO_SYNC_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function saveCachedPayload(data) {
    try {
      localStorage.setItem(
        AUTO_SYNC_KEY,
        JSON.stringify({
          data,
          version: data?.meta?.schema_version || "",
          updatedAtIso: data?.meta?.last_updated_iso || data?.meta?.lastUpdated || new Date().toISOString(),
          syncedAtLocal: new Date().toLocaleTimeString("bn-BD")
        })
      );
    } catch (e) {}
  }

  function applyDateOverrideIfPresent(data) {
    if (!data) return;
    const key = typeof global.getViewedDateKey === "function"
      ? global.getViewedDateKey()
      : (data?.calendar_config?.today_iso || new Date().toISOString().slice(0, 10));

    const rule = data.daily_overrides && data.daily_overrides[key];
    if (!rule) return;

    let selected = rule;
    if (rule.cutoff_time_24h && rule.before_cutoff && rule.after_cutoff) {
      const [cHour, cMin] = String(rule.cutoff_time_24h).split(":").map(Number);
      const tz = document.getElementById("timezoneSelect")?.value || data?.meta?.default_timezone || "Asia/Dhaka";
      let hr24 = new Date().getHours();
      let min = new Date().getMinutes();
      try {
        const parts = new Intl.DateTimeFormat("en-GB", {
          timeZone: tz,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false
        }).formatToParts(new Date());
        hr24 = Number(parts.find((p) => p.type === "hour")?.value ?? hr24);
        min = Number(parts.find((p) => p.type === "minute")?.value ?? min);
      } catch (e) {}
      selected = (hr24 * 60 + min < cHour * 60 + cMin) ? rule.before_cutoff : rule.after_cutoff;
    }

    if (selected.tithi_name) {
      const badge = document.getElementById("tithi-badge");
      const ring = document.getElementById("ring-tithi-label");
      if (badge) badge.innerText = selected.tithi_name;
      if (ring) ring.innerText = selected.tithi_name;
    }
    if (selected.vrat_text) {
      const el = document.getElementById("today-vrat");
      if (el) el.innerText = selected.vrat_text;
    }
    if (selected.tithi_schedule) {
      const tEl = document.getElementById("today-tithi");
      const aEl = document.getElementById("autoTithiStatus");
      if (tEl) tEl.innerText = selected.tithi_schedule;
      if (aEl) aEl.innerText = selected.tithi_schedule;
    }
    if (selected.nakshatra_schedule) {
      const nEl = document.getElementById("today-nakshatra");
      if (nEl) nEl.innerText = selected.nakshatra_schedule;
    }
    if (selected.paran_time) {
      const pEl = document.getElementById("today-paran");
      if (pEl) pEl.innerText = selected.paran_time;
    }
    if (selected.bani_text) {
      const msgEl = document.getElementById("auto-vaishnava-daily-msg");
      const baniEl = document.getElementById("manager-daily-bani");
      if (msgEl) msgEl.innerHTML = `<strong>🕉️ আজকের বৈষ্ণবীয় বার্তা:</strong> ${selected.bani_text}`;
      if (baniEl) baniEl.innerText = `🙏 "${selected.bani_text}"`;
    }
  }

  async function syncPanjikaJson(force = false) {
    const cached = getCachedPayload();
    if (cached && cached.data) {
      if (typeof global.applyExternalFeedPayload === "function") {
        global.applyExternalFeedPayload(cached.data);
      }
      applyDateOverrideIfPresent(cached.data);
    }

    if (!navigator.onLine) return cached?.data || null;

    for (const src of SOURCES) {
      try {
        const sep = src.includes("?") ? "&" : "?";
        const url = force ? `${src}${sep}_ts=${Date.now()}` : src;
        const res = await fetch(url, { cache: "no-store" });
        if (!res.ok) continue;
        const json = await res.json();
        if (!json || typeof json !== "object") continue;

        const prevVersion = cached?.version || "";
        const prevUpdated = cached?.updatedAtIso || "";
        const nextVersion = json?.meta?.schema_version || "";
        const nextUpdated = json?.meta?.last_updated_iso || json?.meta?.lastUpdated || "";

        saveCachedPayload(json);

        if (typeof global.applyExternalFeedPayload === "function") {
          global.applyExternalFeedPayload(json);
        }
        applyDateOverrideIfPresent(json);

        if ((nextVersion && nextVersion !== prevVersion) || (nextUpdated && nextUpdated !== prevUpdated)) {
          if (typeof global.refreshFullViewForViewedDate === "function") {
            global.refreshFullViewForViewedDate();
          }
          applyDateOverrideIfPresent(json);
        }

        const st = document.getElementById("external-sync-status");
        if (st) {
          const verLabel = nextVersion ? ` (v${nextVersion})` : "";
          st.innerHTML = `<strong>সিঙ্ক স্ট্যাটাস:</strong> ✓ JSON অটো-আপডেট সক্রিয়${verLabel} • ${new Date().toLocaleTimeString("bn-BD")}`;
        }
        return json;
      } catch (e) {}
    }

    return cached?.data || null;
  }

  global.panjikaAutoSync = {
    syncNow: () => syncPanjikaJson(true),
    applyOverrides: applyDateOverrideIfPresent
  };

  document.addEventListener("DOMContentLoaded", () => {
    syncPanjikaJson(false);
    setInterval(() => syncPanjikaJson(true), 15 * 60 * 1000);
  });
})(window);
