(function (global) {
  "use strict";

  const STORAGE_KEY = "panjika_1433_3_0_cache";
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

  let activeSyncPromise = null;
  let lastMetaSignature = "";

  function readCache() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && parsed.data ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  function writeCache(data, sourceUrl) {
    try {
      const payload = {
        data,
        sourceUrl: sourceUrl || "cache",
        version: data?.meta?.schema_version || "",
        updatedAtIso: data?.meta?.last_updated_iso || data?.meta?.lastUpdated || "",
        syncedAtLocal: new Date().toLocaleTimeString("bn-BD")
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      return payload;
    } catch (_) {
      return {
        data,
        sourceUrl: sourceUrl || "memory",
        version: data?.meta?.schema_version || "",
        updatedAtIso: data?.meta?.last_updated_iso || data?.meta?.lastUpdated || "",
        syncedAtLocal: new Date().toLocaleTimeString("bn-BD")
      };
    }
  }

  function findTimezoneSelects() {
    const found = new Set();
    const knownIds = ["timezoneSelect", "tzSelect", "panjikaTimezoneSelect", "regionSelect"];
    knownIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el && el.tagName === "SELECT") found.add(el);
    });

    document.querySelectorAll("select").forEach((sel) => {
      const text = sel.textContent || "";
      const idOrName = `${sel.id || ""} ${sel.name || ""}`;
      if (
        text.includes("UTC+06:00") ||
        text.includes("Asia/Dhaka") ||
        text.includes("সেনবাগ") ||
        /timezone|tz|region/i.test(idOrName)
      ) {
        found.add(sel);
      }
    });

    return Array.from(found);
  }

  function getActiveTimezone(data) {
    try {
      const saved = localStorage.getItem(SAVED_TZ_KEY);
      if (saved) return saved;
    } catch (_) {}

    const selects = findTimezoneSelects();
    if (selects[0] && selects[0].value) return selects[0].value;
    return data?.meta?.default_timezone || "Asia/Dhaka";
  }

  function getMinutesInTimezone(tz) {
    const now = new Date();
    try {
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: tz,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).formatToParts(now);
      const hr = Number(parts.find((p) => p.type === "hour")?.value);
      const min = Number(parts.find((p) => p.type === "minute")?.value);
      if (!Number.isNaN(hr) && !Number.isNaN(min)) {
        return hr * 60 + min;
      }
    } catch (_) {}
    return now.getHours() * 60 + now.getMinutes();
  }

  function getCurrentDateIsoInTimezone(tz) {
    try {
      const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: tz,
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      }).formatToParts(new Date());
      const y = parts.find((p) => p.type === "year")?.value;
      const m = parts.find((p) => p.type === "month")?.value;
      const d = parts.find((p) => p.type === "day")?.value;
      if (y && m && d) return `${y}-${m}-${d}`;
    } catch (_) {}
    return new Date().toISOString().slice(0, 10);
  }

  function resolveViewedDateKey(data) {
    if (typeof global.getViewedDateKey === "function") {
      try {
        const k = global.getViewedDateKey();
        if (k) return String(k).trim();
      } catch (_) {}
    }
    const tz = getActiveTimezone(data);
    return getCurrentDateIsoInTimezone(tz) || data?.calendar_config?.today_iso || new Date().toISOString().slice(0, 10);
  }

  function setTextIfExists(id, value) {
    if (typeof value !== "string" || !value.trim()) return;
    const el = document.getElementById(id);
    if (el) el.textContent = value.trim();
  }

  function setHtmlIfExists(id, html) {
    if (typeof html !== "string" || !html.trim()) return;
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  }

  function syncTimezones(data) {
    const selects = findTimezoneSelects();
    const list = Array.isArray(data?.timezones) && data.timezones.length > 0
      ? data.timezones
      : DEFAULT_TIMEZONES;

    let preferred = null;
    try {
      preferred = localStorage.getItem(SAVED_TZ_KEY);
    } catch (_) {}

    selects.forEach((selectEl) => {
      const existing = new Set(Array.from(selectEl.options).map((o) => o.value));
      list.forEach((item) => {
        if (item && item.id && item.label && !existing.has(item.id)) {
          const opt = document.createElement("option");
          opt.value = item.id;
          opt.textContent = item.label;
          selectEl.appendChild(opt);
          existing.add(item.id);
        }
      });

      const desired = preferred || selectEl.value || data?.meta?.default_timezone || "Asia/Dhaka";
      if (desired && existing.has(desired)) {
        selectEl.value = desired;
      }

      const activeOpt = selectEl.options[selectEl.selectedIndex];
      const activeLabel = activeOpt ? activeOpt.textContent : desired;
      setTextIfExists("selectedTzDisplay", activeLabel);
      setTextIfExists("panjikaTzLabel", activeLabel);

      if (!selectEl.dataset.panjikaAutoBound) {
        selectEl.dataset.panjikaAutoBound = "1";
        selectEl.addEventListener("change", () => {
          try {
            localStorage.setItem(SAVED_TZ_KEY, selectEl.value);
          } catch (_) {}

          selects.forEach((other) => {
            if (other !== selectEl && Array.from(other.options).some((o) => o.value === selectEl.value)) {
              other.value = selectEl.value;
            }
          });

          const latest = readCache()?.data || data;
          applyAllDataToDom(latest);
        });
      }
    });
  }

  function pickOverrideForDate(data, dateKey) {
    const overrides = data?.daily_overrides;
    if (!overrides || typeof overrides !== "object") return null;

    const rule = overrides[dateKey];
    if (!rule) return null;

    if (rule.cutoff_time_24h && rule.before_cutoff && rule.after_cutoff) {
      const [cHourStr, cMinStr] = String(rule.cutoff_time_24h).split(":");
      const cHour = Number(cHourStr);
      const cMin = Number(cMinStr);
      if (!Number.isNaN(cHour) && !Number.isNaN(cMin)) {
        const tz = getActiveTimezone(data);
        const currentMins = getMinutesInTimezone(tz);
        const cutoffMins = cHour * 60 + cMin;
        return currentMins < cutoffMins ? rule.before_cutoff : rule.after_cutoff;
      }
    }

    return rule;
  }

  function fillPlaceholders(data) {
    if (!data) return;
    const bibidho = data.bibidho_details || {};
    const upcoming = data.calendar_config?.upcoming_brata || {};
    const msgs = Array.isArray(data.auto_messages) && data.auto_messages.length > 0
      ? data.auto_messages
      : (Array.isArray(data.daily_auto_messages) ? data.daily_auto_messages : []);

    document.querySelectorAll("*").forEach((el) => {
      if (el.children.length > 0) return;
      const txt = (el.textContent || "").trim();
      if (!txt) return;

      if (txt.includes("হিসাব করা হচ্ছে")) {
        if (txt.includes("যাত্রা") && bibidho.jatra_jogini) {
          el.textContent = `যাত্রা ও যোগিনী: ${bibidho.jatra_jogini}`;
        } else if (txt.includes("যোগিনী") && bibidho.jatra_jogini) {
          el.textContent = `যোগিনী অবস্থান: ${bibidho.jatra_jogini}`;
        } else if (txt.includes("দিক শূল") && bibidho.dik_shul) {
          el.textContent = `দিক শূল: ${bibidho.dik_shul}`;
        } else if (bibidho.shubhokormo) {
          el.textContent = bibidho.shubhokormo;
        }
      } else if (txt.includes("লোড হচ্ছে") || txt.includes("প্রস্তুত হচ্ছে")) {
        if (txt.includes("বৈষ্ণবীয় বার্তা") && msgs[0]) {
          el.textContent = msgs[0];
        } else if ((txt.includes("একাদশী") || txt.includes("ব্রত")) && upcoming.name) {
          el.textContent = `${upcoming.name} (${upcoming.date || ""})`;
        } else if (data.calendar_config?.today_bangla) {
          el.textContent = data.calendar_config.today_bangla;
        }
      }
    });
  }

  function applyAllDataToDom(data) {
    if (!data || typeof data !== "object") return;

    syncTimezones(data);

    const meta = data.meta || {};
    const cal = data.calendar_config || {};
    const tithiRule = cal.today_tithi_rule || {};
    const upcoming = cal.upcoming_brata || {};
    const bibidho = data.bibidho_details || {};
    const dateKey = resolveViewedDateKey(data);
    const activeRule = pickOverrideForDate(data, dateKey);

    // তারিখ ও পঞ্জিকা হেডার
    if (dateKey === cal.today_iso && cal.today_bangla) {
      setTextIfExists("today-bangla-date", cal.today_bangla);
    }

    // তিথি, পক্ষ, নক্ষত্র, যোগ, করণ, রাশি
    setTextIfExists("today-paksha", tithiRule.paksha);
    setTextIfExists("today-next-tithi", tithiRule.next_tithi);
    setTextIfExists("today-yoga", tithiRule.yoga);
    setTextIfExists("today-karana", tithiRule.karana);
    setTextIfExists("today-rashi", tithiRule.chandra_rashi);

    // আজকের তিথি ও ব্রত তথ্য (override থাকলে তা অগ্রাধিকার পাবে)
    const tithiName = activeRule?.tithi_name || tithiRule.current_tithi;
    setTextIfExists("tithi-badge", tithiName);
    setTextIfExists("ring-tithi-label", tithiName);

    setTextIfExists("today-vrat", activeRule?.vrat_text || upcoming.name);
    setTextIfExists("today-tithi", activeRule?.tithi_schedule || tithiRule.current_tithi);
    setTextIfExists("autoTithiStatus", activeRule?.tithi_schedule || tithiRule.current_tithi);
    setTextIfExists("today-nakshatra", activeRule?.nakshatra_schedule || tithiRule.nakshatra);
    setTextIfExists("today-paran", activeRule?.paran_time || upcoming.paran);

    // একাদশী ও পারণ তথ্য
    setTextIfExists("upcoming-brata-name", upcoming.name);
    setTextIfExists("upcoming-brata-date", upcoming.date);
    setTextIfExists("upcoming-brata-paran", upcoming.paran);
    setTextIfExists("upcoming-brata-mantra", upcoming.mantra || upcoming.brata_samorpon_mantra);
    setTextIfExists("upcoming-paran-mantra", upcoming.paran_mantra);

    // বৈষ্ণবীয় বার্তা
    const msgs = Array.isArray(data.auto_messages) && data.auto_messages.length > 0
      ? data.auto_messages
      : (Array.isArray(data.daily_auto_messages) ? data.daily_auto_messages : []);
    const dayIndex = Math.abs(new Date(`${dateKey}T00:00:00Z`).getUTCDate() || 0) % (msgs.length || 1);
    const bani = activeRule?.bani_text || msgs[dayIndex] || msgs[0];

    if (bani) {
      setHtmlIfExists("auto-vaishnava-daily-msg", `<strong>🕉️ আজকের বৈষ্ণবীয় বার্তা:</strong> ${bani}`);
      setTextIfExists("manager-daily-bani", `🙏 "${bani}"`);
    }

    // বিবিধ তথ্য
    setTextIfExists("bibidho-jatra-jogini", bibidho.jatra_jogini);
    setTextIfExists("bibidho-dik-shul", bibidho.dik_shul);
    setTextIfExists("bibidho-shubhokormo", bibidho.shubhokormo);
    setTextIfExists("bibidho-bibaho", bibidho.bibaho);

    fillPlaceholders(data);

    // হোস্ট পেজের কাস্টম হুক থাকলে সেটিও চালানো
    if (typeof global.applyExternalFeedPayload === "function") {
      try { global.applyExternalFeedPayload(data, dateKey, activeRule); } catch (_) {}
    }

    if (meta.schema_version) {
      document.documentElement.dataset.panjikaSchema = meta.schema_version;
    }
  }

  function updateSyncStatusBadge(statusText) {
    const el = document.getElementById("external-sync-status");
    if (el) {
      el.innerHTML = statusText;
    }
  }

  async function syncFromSources(force = false) {
    if (activeSyncPromise) return activeSyncPromise;

    activeSyncPromise = (async () => {
      const cached = readCache();
      if (cached && cached.data) {
        applyAllDataToDom(cached.data);
      } else {
        syncTimezones(null);
      }

      if (typeof navigator !== "undefined" && navigator.onLine === false) {
        updateSyncStatusBadge(
          `<strong>সিঙ্ক স্ট্যাটাস:</strong> অফলাইন মোড — সংরক্ষিত ডেটা সক্রিয়`
        );
        return cached?.data || null;
      }

      for (const source of SOURCES) {
        try {
          const separator = source.includes("?") ? "&" : "?";
          const fetchUrl = force ? `${source}${separator}_ts=${Date.now()}` : source;
          const res = await fetch(fetchUrl, { cache: "no-store" });
          if (!res.ok) continue;

          const json = await res.json();
          if (!json || typeof json !== "object" || !json.meta) continue;

          const saved = writeCache(json, source);
          const signature = `${json.meta.schema_version || ""}::${json.meta.last_updated_iso || json.meta.lastUpdated || ""}`;
          const changed = signature !== lastMetaSignature;
          lastMetaSignature = signature;

          applyAllDataToDom(json);

          if (changed) {
            const hooks = [
              global.refreshFullViewForViewedDate,
              global.updateLiveClock,
              global.pjUpdateClock,
              global.renderPanjika,
              global.updatePanjikaUI
            ];
            hooks.forEach((fn) => {
              if (typeof fn === "function") {
                try { fn(); } catch (_) {}
              }
            });
            applyAllDataToDom(json);
          }

          const verText = saved.version ? ` (v${saved.version})` : "";
          updateSyncStatusBadge(
            `<strong>সিঙ্ক স্ট্যাটাস:</strong> ✓ অটো-আপডেট সক্রিয়${verText} • ${saved.syncedAtLocal}`
          );
          return json;
        } catch (_) {
          // পরবর্তী সোর্স চেষ্টা করবে
        }
      }

      if (cached && cached.data) {
        updateSyncStatusBadge(
          `<strong>সিঙ্ক স্ট্যাটাস:</strong> ক্যাশ ডেটা সক্রিয় (${cached.syncedAtLocal || "সংরক্ষিত"})`
        );
        return cached.data;
      }

      updateSyncStatusBadge(
        `<strong>সিঙ্ক স্ট্যাটাস:</strong> লোকাল ডিফল্ট মোড সক্রিয়`
      );
      return null;
    })();

    try {
      return await activeSyncPromise;
    } finally {
      activeSyncPromise = null;
    }
  }

  function boot() {
    const cached = readCache();
    if (cached && cached.data) {
      applyAllDataToDom(cached.data);
    } else {
      syncTimezones(null);
    }

    syncFromSources(false);

    setTimeout(() => {
      const latest = readCache()?.data || null;
      applyAllDataToDom(latest);
    }, 500);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }

  // প্রতি ১০ মিনিটে দৃশ্যমান অবস্থায় স্বয়ংক্রিয় সিঙ্ক
  setInterval(() => {
    if (document.visibilityState === "visible") {
      syncFromSources(true);
    }
  }, 10 * 60 * 1000);

  // প্রতি ১ মিনিটে কাট-অফ সময় (যেমন ১৫:১৬) ও তারিখ পরিবর্তনের সাথে সাথে ওভাররাইড রিফ্রেশ
  setInterval(() => {
    const latest = readCache()?.data;
    if (latest) applyAllDataToDom(latest);
  }, 60 * 1000);

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      syncFromSources(true);
    }
  });

  window.addEventListener("online", () => {
    syncFromSources(true);
  });

  global.panjikaAutoSync = {
    syncNow: () => syncFromSources(true),
    applyData: (data) => {
      if (data && typeof data === "object") {
        writeCache(data, "manual");
        applyAllDataToDom(data);
      }
    },
    refreshView: () => {
      const latest = readCache()?.data || null;
      applyAllDataToDom(latest);
    },
    getStatus: () => {
      const cached = readCache();
      return {
        hasCachedData: Boolean(cached?.data),
        sourceUrl: cached?.sourceUrl || null,
        version: cached?.version || null,
        updatedAtIso: cached?.updatedAtIso || null,
        syncedAtLocal: cached?.syncedAtLocal || null,
        activeTimezone: getActiveTimezone(cached?.data),
        viewedDateKey: resolveViewedDateKey(cached?.data)
      };
    }
  };
})(window);
