(function (global) {
  const AUTO_SYNC_KEY = "panjika_1433_full_sync_v5";
  const SAVED_TZ_KEY = "panjikaTimezone";
  const SOURCES = [
    "./panjika-data.json",
    "https://raw.githubusercontent.com/dinasreeshachinandas-max/jagannathsebangan/main/panjika-data.json",
    "https://jagannathsebangan.vercel.app/panjika-data.json"
  ];

  const INTL_TIMEZONES = [
    { id: "Asia/Dhaka", label: "সেনবাগ/ঢাকা, বাংলাদেশ (BST, UTC+06:00)" },
    { id: "Asia/Kolkata", label: "কলকাতা, ভারত (IST, UTC+05:30)" },
    { id: "Asia/Riyadh", label: "সৌদি আরব / মধ্যপ্রাচ্য (AST, UTC+03:00)" },
    { id: "Asia/Dubai", label: "সংযুক্ত আরব আমিরাত (GST, UTC+04:00)" },
    { id: "Europe/London", label: "যুক্তরাজ্য (GMT/BST)" },
    { id: "America/New_York", label: "যুক্তরাষ্ট্র পূর্ব (EST/EDT)" },
    { id: "Australia/Sydney", label: "অস্ট্রেলিয়া (AEST/AEDT)" }
  ];

  let isSyncing = false;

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

  function findAllTimezoneSelects() {
    const found = new Set();
    const byId = ["timezoneSelect", "tzSelect", "panjikaTimezoneSelect", "regionSelect"];
    byId.forEach((id) => {
      const el = document.getElementById(id);
      if (el && el.tagName === "SELECT") found.add(el);
    });
    document.querySelectorAll("select").forEach((sel) => {
      const txt = sel.textContent || "";
      if (
        txt.includes("UTC+06:00") ||
        txt.includes("Asia/Dhaka") ||
        txt.includes("সেনবাগ") ||
        /timezone|tz|region/i.test(sel.id || "") ||
        /timezone|tz|region/i.test(sel.name || "")
      ) {
        found.add(sel);
      }
    });
    return Array.from(found);
  }

  function runHostViewHooks() {
    const hooks = [
      () => typeof global.refreshFullViewForViewedDate === "function" && global.refreshFullViewForViewedDate(),
      () => typeof global.updateLiveClock === "function" && global.updateLiveClock(),
      () => typeof global.pjUpdateClock === "function" && global.pjUpdateClock(),
      () => typeof global.renderPanjika === "function" && global.renderPanjika(),
      () => typeof global.updatePanjikaUI === "function" && global.updatePanjikaUI()
    ];
    hooks.forEach((fn) => {
      try { fn(); } catch (e) {}
    });
  }

  function populateInternationalTimezones(data) {
    const selects = findAllTimezoneSelects();
    if (!selects.length) return;

    const list = Array.isArray(data?.timezones) && data.timezones.length > 0
      ? data.timezones
      : INTL_TIMEZONES;

    let preferredTz = null;
    try {
      preferredTz = localStorage.getItem(SAVED_TZ_KEY);
    } catch (e) {}

    selects.forEach((selectEl) => {
      const targetTz = preferredTz || selectEl.value || data?.meta?.default_timezone || "Asia/Dhaka";
      const existing = new Set(Array.from(selectEl.options).map((o) => o.value));

      list.forEach((item) => {
        if (!item || !item.id || !item.label) return;
        if (!existing.has(item.id)) {
          const opt = document.createElement("option");
          opt.value = item.id;
          opt.textContent = item.label;
          selectEl.appendChild(opt);
          existing.add(item.id);
        }
      });

      if (targetTz && existing.has(targetTz)) {
        selectEl.value = targetTz;
      }

      const activeOpt = selectEl.options[selectEl.selectedIndex];
      const activeLabel = activeOpt ? activeOpt.textContent : targetTz;
      const tzDisplay = document.getElementById("selectedTzDisplay");
      const tzLabel = document.getElementById("panjikaTzLabel");
      if (tzDisplay && activeLabel) tzDisplay.textContent = activeLabel;
      if (tzLabel && activeLabel) tzLabel.textContent = activeLabel;

      if (!selectEl.dataset.panjikaTzBound) {
        selectEl.dataset.panjikaTzBound = "1";
        selectEl.addEventListener("change", () => {
          try {
            localStorage.setItem(SAVED_TZ_KEY, selectEl.value);
          } catch (e) {}
          selects.forEach((other) => {
            if (other !== selectEl && Array.from(other.options).some((o) => o.value === selectEl.value)) {
              other.value = selectEl.value;
            }
          });
          if (typeof global.getRealCurrentDateInTimezone === "function" && "currentViewedDate" in global) {
            global.currentViewedDate = global.getRealCurrentDateInTimezone(selectEl.value);
          }
          runHostViewHooks();
          const cached = getCachedPayload();
          if (cached?.data) applyDateOverrideIfPresent(cached.data);
        });
      }
    });
  }

  function fillStuckPlaceholdersFromData(data) {
    if (!data) return;
    const bibidho = data.bibidho_details || {};
    const upcoming = data.calendar_config?.upcoming_brata || {};
    const msgs = Array.isArray(data.auto_messages) ? data.auto_messages : [];

    document.querySelectorAll("*").forEach((el) => {
      if (el.children.length > 0) return;
      const txt = (el.textContent || "").trim();
      if (!txt) return;

      if (txt.includes("হিসাব করা হচ্ছে")) {
        if (txt.includes("যাত্রা") && bibidho.jatra_jogini) {
          el.textContent = `যাত্রা: ${bibidho.jatra_jogini}`;
        } else if (txt.includes("যোগিনী") && bibidho.jatra_jogini) {
          el.textContent = `যোগিনী অবস্থান: ${bibidho.jatra_jogini}`;
        } else if (txt.includes("দিক শূল") && bibidho.dik_shul) {
          el.textContent = `দিক শূল: ${bibidho.dik_shul}`;
        } else if (bibidho.shubhokormo) {
          el.textContent = txt.replace("হিসাব করা হচ্ছে...", bibidho.shubhokormo);
        }
      } else if (txt.includes("লোড হচ্ছে") || txt.includes("প্রস্তুত হচ্ছে")) {
        if (txt.includes("বৈষ্ণবীয় বার্তা") && msgs[0]) {
          el.textContent = msgs[0];
        } else if (txt.includes("একাদশী") && upcoming.name) {
          el.textContent = `${upcoming.name} (${upcoming.date || ""})`;
        } else if (data.calendar_config?.today_bangla) {
          el.textContent = data.calendar_config.today_bangla;
        }
      }
    });
  }

  function applyDateOverrideIfPresent(data) {
    if (!data) return;
    const key = typeof global.getViewedDateKey === "function"
      ? global.getViewedDateKey()
      : (data?.calendar_config?.today_iso || new Date().toISOString().slice(0, 10));

    const rule = data.daily_overrides && data.daily_overrides[key];
    fillStuckPlaceholdersFromData(data);
    if (!rule) return;

    let selected = rule;
    if (rule.cutoff_time_24h && rule.before_cutoff && rule.after_cutoff) {
      const [cHour, cMin] = String(rule.cutoff_time_24h).split(":").map(Number);
      const selects = findAllTimezoneSelects();
      const tz = selects[0]?.value || data?.meta?.default_timezone || "Asia/Dhaka";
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
    if (isSyncing) return getCachedPayload()?.data || null;
    isSyncing = true;

    try {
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
            runHostViewHooks();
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
    } finally {
      isSyncing = false;
    }
  }

  global.panjikaAutoSync = {
    syncNow: () => syncPanjikaJson(true),
    applyOverrides: applyDateOverrideIfPresent,
    refreshTimezones: () => populateInternationalTimezones(getCachedPayload()?.data || null)
  };

  function bootSync() {
    populateInternationalTimezones(getCachedPayload()?.data || null);
    syncPanjikaJson(false);
    setTimeout(() => {
      populateInternationalTimezones(getCachedPayload()?.data || null);
      fillStuckPlaceholdersFromData(getCachedPayload()?.data || null);
    }, 600);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootSync);
  } else {
    bootSync();
  }

  setInterval(() => {
    if (document.visibilityState === "visible" && navigator.onLine) {
      syncPanjikaJson(true);
    }
  }, 15 * 60 * 1000);

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      syncPanjikaJson(true);
    }
  });

  window.addEventListener("online", () => {
    syncPanjikaJson(true);
  });
})(window);
