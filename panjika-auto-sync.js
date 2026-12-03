(function (global) {
  const AUTO_SYNC_KEY = "panjika_1433_full_sync_v4";
  const SAVED_TZ_KEY = "panjikaTimezone";
  const SOURCES = [
    "./panjika-data.json",
    "https://raw.githubusercontent.com/dinasreeshachinandas-max/jagannathsebangan/main/panjika-data.json",
    "https://jagannathsebangan.vercel.app/panjika-data.json"
  ];

  const DEFAULT_TIMEZONES = [
    { id: "Asia/Dhaka", label: "বাংলাদেশ (BST, UTC+06:00) — সেনবাগ/ঢাকা" },
    { id: "Asia/Kolkata", label: "ভারত (IST, UTC+05:30) — কলকাতা" },
    { id: "Asia/Riyadh", label: "সৌদি আরব / মধ্যপ্রাচ্য (AST, UTC+03:00)" },
    { id: "Asia/Dubai", label: "সংযুক্ত আরব আমিরাত (GST, UTC+04:00)" },
    { id: "Europe/London", label: "যুক্তরাজ্য (GMT/BST)" },
    { id: "America/New_York", label: "যুক্তরাষ্ট্র পূর্ব (EST/EDT)" },
    { id: "Australia/Sydney", label: "অস্ট্রেলিয়া (AEST/AEDT)" }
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

  function findTimezoneSelect() {
    return (
      document.getElementById("timezoneSelect") ||
      document.getElementById("tzSelect") ||
      document.querySelector('select[name*="timezone" i], select[id*="timezone" i], select[id*="tz" i]')
    );
  }

  function triggerViewRefreshForTimezone(tzValue) {
    const selectEl = findTimezoneSelect();
    const chosenOpt = selectEl?.options?.[selectEl.selectedIndex];
    const labelText = chosenOpt ? chosenOpt.textContent : tzValue;

    const tzDisplay = document.getElementById("selectedTzDisplay");
    const tzLabel = document.getElementById("panjikaTzLabel");
    if (tzDisplay && labelText) tzDisplay.textContent = labelText;
    if (tzLabel && labelText) tzLabel.textContent = labelText;

    if (typeof global.pjChangeRegion === "function") {
      try { global.pjChangeRegion(tzValue); } catch (e) {}
    }
    if (typeof global.refreshFullViewForViewedDate === "function") {
      try { global.refreshFullViewForViewedDate(); } catch (e) {}
    }
    if (typeof global.updateLiveClock === "function") {
      try { global.updateLiveClock(); } catch (e) {}
    }
    if (typeof global.pjUpdateClock === "function") {
      try { global.pjUpdateClock(); } catch (e) {}
    }

    const cached = getCachedPayload();
    if (cached?.data) {
      applyDateOverrideIfPresent(cached.data);
    }
  }

  function populateInternationalTimezones(data) {
    const selectEl = findTimezoneSelect();
    if (!selectEl) return;

    const list = Array.isArray(data?.timezones) && data.timezones.length > 0
      ? data.timezones
      : DEFAULT_TIMEZONES;

    let preferredTz = null;
    try {
      preferredTz = localStorage.getItem(SAVED_TZ_KEY);
    } catch (e) {}
    if (!preferredTz) {
      preferredTz = selectEl.value || data?.meta?.default_timezone || "Asia/Dhaka";
    }

    const existingValues = new Set(Array.from(selectEl.options).map((opt) => opt.value));
    list.forEach((item) => {
      if (!item || !item.id || !item.label) return;
      if (!existingValues.has(item.id)) {
        const opt = document.createElement("option");
        opt.value = item.id;
        opt.textContent = item.label;
        selectEl.appendChild(opt);
        existingValues.add(item.id);
      }
    });

    if (preferredTz && existingValues.has(preferredTz)) {
      selectEl.value = preferredTz;
    }

    const activeOpt = selectEl.options[selectEl.selectedIndex];
    const activeLabel = activeOpt ? activeOpt.textContent : preferredTz;
    const tzDisplay = document.getElementById("selectedTzDisplay");
    const tzLabel = document.getElementById("panjikaTzLabel");
    if (tzDisplay && activeLabel) tzDisplay.textContent = activeLabel;
    if (tzLabel && activeLabel) tzLabel.textContent = activeLabel;

    if (!selectEl.dataset.autoSyncTzBound) {
      selectEl.dataset.autoSyncTzBound = "1";
      selectEl.addEventListener("change", () => {
        try {
          localStorage.setItem(SAVED_TZ_KEY, selectEl.value);
        } catch (e) {}
        triggerViewRefreshForTimezone(selectEl.value);
      });
    }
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
      const tz = findTimezoneSelect()?.value || data?.meta?.default_timezone || "Asia/Dhaka";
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

  function applyPayloadToUi(data) {
    if (!data) return;
    populateInternationalTimezones(data);
    if (typeof global.applyExternalFeedPayload === "function") {
      try { global.applyExternalFeedPayload(data); } catch (e) {}
    }
    applyDateOverrideIfPresent(data);
  }

  async function syncPanjikaJson(force = false) {
    const cached = getCachedPayload();
    if (cached && cached.data) {
      applyPayloadToUi(cached.data);
    } else {
      populateInternationalTimezones(null);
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
        applyPayloadToUi(json);

        if ((nextVersion && nextVersion !== prevVersion) || (nextUpdated && nextUpdated !== prevUpdated)) {
          if (typeof global.refreshFullViewForViewedDate === "function") {
            try { global.refreshFullViewForViewedDate(); } catch (e) {}
          }
          applyPayloadToUi(json);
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
    applyOverrides: applyDateOverrideIfPresent,
    refreshTimezones: () => populateInternationalTimezones(getCachedPayload()?.data || null)
  };

  document.addEventListener("DOMContentLoaded", () => {
    syncPanjikaJson(false);
    setInterval(() => syncPanjikaJson(true), 10 * 60 * 1000);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      syncPanjikaJson(true);
    }
  });

  window.addEventListener("online", () => {
    syncPanjikaJson(true);
  });
})(window);
