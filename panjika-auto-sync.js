(function (global) {
  "use strict";

  const STORAGE_KEY = "panjika_1433_to_1434_cache";
  const SAVED_TZ_KEY = "panjikaTimezone";
  const CUSTOM_BN_KEY = "panjikaDirectBanglaEntriesV1";
  const IDB_NAME = "VaishnavaPanjikaIDB_v1";
  const IDB_STORE = "panjika_records";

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

  const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  const BN_MONTHS = [
    "জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন",
    "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"
  ];
  const BN_WEEKDAYS = [
    "রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"
  ];

  let activeSyncPromise = null;
  let lastMetaSignature = "";

  function toBanglaDigits(input) {
    return String(input).replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
  }

  function normalizeText(str) {
    return String(str || "").replace(/\s+/g, " ").trim();
  }

  function formatIsoToBanglaEnglishDate(isoDate) {
    const parts = String(isoDate || "").split("-").map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return "";
    const [year, month, day] = parts;
    const monthName = BN_MONTHS[month - 1];
    if (!monthName) return "";
    return `${toBanglaDigits(String(day).padStart(2, "0"))} ${monthName} ${toBanglaDigits(year)}`;
  }

  function formatIsoToBanglaWeekday(isoDate, tz) {
    const parts = String(isoDate || "").split("-").map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return "";
    try {
      const dt = new Date(`${isoDate}T12:00:00Z`);
      const wdShort = new Intl.DateTimeFormat("en-US", {
        timeZone: tz || "Asia/Dhaka",
        weekday: "short"
      }).format(dt);
      const map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      return BN_WEEKDAYS[map[wdShort]] || "";
    } catch (_) {
      return "";
    }
  }

  function saveBackupToIDB(payload) {
    if (typeof indexedDB === "undefined") return;
    try {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE, { keyPath: "id" });
        }
      };
      req.onsuccess = (e) => {
        try {
          const db = e.target.result;
          const tx = db.transaction(IDB_STORE, "readwrite");
          tx.objectStore(IDB_STORE).put({ id: "latest_panjika_feed", payload, savedAt: Date.now() });
        } catch (_) {}
      };
    } catch (_) {}
  }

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
    const payload = {
      data,
      sourceUrl: sourceUrl || "cache",
      version: data?.meta?.schema_version || "",
      updatedAtIso: data?.meta?.last_updated_iso || data?.meta?.lastUpdated || "",
      syncedAtLocal: new Date().toLocaleTimeString("bn-BD")
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (_) {}
    saveBackupToIDB(payload);
    return payload;
  }

  function readCustomBanglaOverride(dateKey) {
    try {
      const raw = localStorage.getItem(CUSTOM_BN_KEY);
      if (!raw) return null;
      const map = JSON.parse(raw);
      const item = map && map[dateKey];
      if (!item || typeof item !== "object") return null;
      return {
        tithi_name: item.tithiName || "",
        vrat_text: item.tithiName || "",
        paran_time: item.paranTime || "",
        tithi_schedule: item.tithiSchedule || "",
        nakshatra_schedule: item.nakshatraSchedule || "",
        bani_text: item.baniText || ""
      };
    } catch (_) {
      return null;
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

  function getYearEditorConfig(data) {
    const editor = data?.era_and_year_config || data?.year_edition_editor || {};
    const cal = data?.calendar_config || {};
    return {
      activeBanglaYear: editor.active_bangla_year || "১৪৩৩",
      yearEndIso: editor.year_end_iso || "2027-04-14",
      sourceNote: editor.source_edition_note || editor.source_panjika_note || "১৪৩৩ বঙ্গাব্দ পঞ্জিকা",
      todayIso: cal.today_iso || "2026-12-03",
      todayBangla: cal.today_bangla || "",
      coverEras: editor.cover_eras || null
    };
  }

  function resolveEffectiveDateKey(data, tz) {
    const cfg = getYearEditorConfig(data);
    let candidate = cfg.todayIso;

    if (typeof global.getViewedDateKey === "function") {
      try {
        const viewed = global.getViewedDateKey();
        if (viewed) candidate = String(viewed).trim();
      } catch (_) {}
    } else {
      const realToday = getCurrentDateIsoInTimezone(tz);
      if (realToday) candidate = realToday;
    }

    if (cfg.yearEndIso && candidate > cfg.yearEndIso) {
      const hasNewYearOverride = Boolean(data?.daily_overrides && data.daily_overrides[candidate]);
      if (!hasNewYearOverride) {
        return cfg.yearEndIso;
      }
    }

    return candidate;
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

  function applyCoverErasOnly(data) {
    const cfg = getYearEditorConfig(data);
    const eras = cfg.coverEras;
    if (!eras || typeof eras !== "object") return;

    const parts = [];
    if (eras.bangabda) parts.push(`বঙ্গাব্দ-${eras.bangabda}`);
    if (eras.krishnabda) parts.push(`শ্রীকৃষ্ণাব্দ-${eras.krishnabda}`);
    if (eras.gaurabda) parts.push(`শ্রী গৌরাব্দ-${eras.gaurabda}`);
    if (eras.khristabda) parts.push(`খ্রিস্টাব্দ-${eras.khristabda}`);
    if (eras.shakabda) parts.push(`শকাব্দ-${eras.shakabda}`);
    if (eras.sambat) parts.push(`সংবৎ-${eras.sambat}`);

    if (!parts.length) return;
    const eraText = parts.join(", ");

    setTextIfExists("cover-era-years", eraText);
    setTextIfExists("panjika-era-years", eraText);

    document.querySelectorAll("*").forEach((el) => {
      if (el.children.length > 0) return;
      const txt = normalizeText(el.textContent);
      if (txt.includes("বঙ্গাব্দ-") && txt.includes("শ্রীকৃষ্ণাব্দ-") && txt.includes("খ্রিস্টাব্দ-")) {
        el.textContent = eraText;
      }
    });
  }

  function findCalendarRowByIso(data, dateKey) {
    const calMap = data?.bangla_calendar_1433 || data?.bangla_calendar;
    if (!calMap || typeof calMap !== "object") return null;

    const bnDateStr = formatIsoToBanglaEnglishDate(dateKey);
    const parts = String(dateKey || "").split("-").map(Number);
    const shortNoZero = parts.length === 3
      ? `${toBanglaDigits(parts[2])} ${BN_MONTHS[parts[1] - 1]} ${toBanglaDigits(parts[0])}`
      : "";

    for (const rows of Object.values(calMap)) {
      if (!Array.isArray(rows)) continue;
      for (const row of rows) {
        if (!row || typeof row !== "object") continue;
        const eng = normalizeText(row.eng);
        if (eng === bnDateStr || (shortNoZero && eng === shortNoZero)) {
          return row;
        }
      }
    }
    return null;
  }

  function findEventsForDate(data, dateKey) {
    const bnDateStr = formatIsoToBanglaEnglishDate(dateKey);
    const parts = String(dateKey || "").split("-").map(Number);
    const shortNoZero = parts.length === 3
      ? `${toBanglaDigits(parts[2])} ${BN_MONTHS[parts[1] - 1]} ${toBanglaDigits(parts[0])}`
      : "";
    const dayMonth = parts.length === 3
      ? `${toBanglaDigits(String(parts[2]).padStart(2, "0"))} ${BN_MONTHS[parts[1] - 1]}`
      : "";

    const matches = (txt) => {
      const t = normalizeText(txt);
      if (!t) return false;
      return (
        (bnDateStr && t.includes(bnDateStr)) ||
        (shortNoZero && t.includes(shortNoZero)) ||
        (dayMonth && t.includes(dayMonth))
      );
    };

    const ekadashiList = Array.isArray(data?.ekadashi_1433) ? data.ekadashi_1433 : (Array.isArray(data?.ekadashi) ? data.ekadashi : []);
    const purnimaList = Array.isArray(data?.purnima_amavasya_1433) ? data.purnima_amavasya_1433 : (Array.isArray(data?.purnima_amavasya) ? data.purnima_amavasya : []);
    const porbodinList = Array.isArray(data?.porbodin_1433) ? data.porbodin_1433 : (Array.isArray(data?.porbodin) ? data.porbodin : []);
    const grohonList = Array.isArray(data?.grohon) ? data.grohon : [];

    return {
      ekadashi: ekadashiList.filter((x) => matches(x?.date)),
      purnimaAmavasya: purnimaList.filter((x) => matches(x?.date) || matches(x?.purnima) || matches(x?.amavasya)),
      porbodin: porbodinList.filter((x) => matches(x?.date)),
      grohon: grohonList.filter((x) => matches(x?.date))
    };
  }

  function buildDaySummaryFromJson(data, dateKey, tz) {
    const cal = data?.calendar_config || {};
    const row = findCalendarRowByIso(data, dateKey);
    const events = findEventsForDate(data, dateKey);

    const weekday = row?.bar || formatIsoToBanglaWeekday(dateKey, tz);
    const engFormatted = row?.eng || formatIsoToBanglaEnglishDate(dateKey);
    const banglaDate = (dateKey === cal.today_iso && cal.today_bangla)
      ? cal.today_bangla
      : (row?.bangla || "");

    const headerDate = (dateKey === cal.today_iso && cal.today_bangla)
      ? cal.today_bangla
      : (banglaDate && engFormatted
        ? `${banglaDate} (${weekday ? `${weekday}, ` : ""}${engFormatted})`
        : (engFormatted || dateKey));

    const notes = [];
    if (row?.note) notes.push(row.note);
    events.ekadashi.forEach((e) => {
      notes.push(`${e.name}${e.paran ? ` — পারণ: ${e.paran}` : ""}`);
    });
    events.purnimaAmavasya.forEach((p) => {
      if (p.tithi) notes.push(p.tithi);
    });
    events.porbodin.forEach((b) => {
      const label = b.name || b.porbodin;
      if (label) notes.push(`${label}${b.details ? ` (${b.details})` : ""}`);
    });
    events.grohon.forEach((g) => {
      if (g.name) notes.push(`${g.name}${g.sparsha ? ` (${g.sparsha} - ${g.moksha || ""})` : ""}`);
    });

    const uniqueNotes = Array.from(new Set(notes.filter(Boolean)));
    const firstEkadashi = events.ekadashi[0] || null;

    return {
      headerDate,
      noteText: uniqueNotes.join(" • "),
      ekadashi: firstEkadashi
    };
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
          [global.updateLiveClock, global.pjUpdateClock].forEach((fn) => {
            if (typeof fn === "function") {
              try { fn(); } catch (_) {}
            }
          });
        });
      }
    });
  }

  function pickOverrideForDate(data, dateKey, tz) {
    const customBn = readCustomBanglaOverride(dateKey);
    const overrides = data?.daily_overrides;
    let baseRule = null;

    if (overrides && typeof overrides === "object" && overrides[dateKey]) {
      const rule = overrides[dateKey];
      if (rule.cutoff_time_24h && rule.before_cutoff && rule.after_cutoff) {
        const [hStr, mStr] = String(rule.cutoff_time_24h).split(":");
        const cHour = Number(hStr);
        const cMin = Number(mStr);
        if (!Number.isNaN(cHour) && !Number.isNaN(cMin)) {
          const currentMins = getMinutesInTimezone(tz);
          const cutoffMins = cHour * 60 + cMin;
          baseRule = currentMins < cutoffMins ? rule.before_cutoff : rule.after_cutoff;
        } else {
          baseRule = rule;
        }
      } else {
        baseRule = rule;
      }
    }

    if (!baseRule && !customBn) return null;
    return {
      ...(baseRule || {}),
      ...(customBn?.tithi_name ? { tithi_name: customBn.tithi_name } : {}),
      ...(customBn?.vrat_text ? { vrat_text: customBn.vrat_text } : {}),
      ...(customBn?.paran_time ? { paran_time: customBn.paran_time } : {}),
      ...(customBn?.tithi_schedule ? { tithi_schedule: customBn.tithi_schedule } : {}),
      ...(customBn?.nakshatra_schedule ? { nakshatra_schedule: customBn.nakshatra_schedule } : {}),
      ...(customBn?.bani_text ? { bani_text: customBn.bani_text } : {})
    };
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
    applyCoverErasOnly(data);

    const meta = data.meta || {};
    const cal = data.calendar_config || {};
    const tithiRule = cal.today_tithi_rule || {};
    const upcoming = cal.upcoming_brata || {};
    const bibidho = data.bibidho_details || {};
    const tz = getActiveTimezone(data);
    const dateKey = resolveEffectiveDateKey(data, tz);
    const activeRule = pickOverrideForDate(data, dateKey, tz);
    const dayInfo = buildDaySummaryFromJson(data, dateKey, tz);

    setTextIfExists("today-bangla-date", dayInfo.headerDate);

    setTextIfExists("today-paksha", tithiRule.paksha);
    setTextIfExists("today-next-tithi", tithiRule.next_tithi);
    setTextIfExists("today-yoga", tithiRule.yoga);
    setTextIfExists("today-karana", tithiRule.karana);
    setTextIfExists("today-rashi", tithiRule.chandra_rashi);

    const tithiLabel = activeRule?.tithi_name
      || dayInfo.ekadashi?.name
      || dayInfo.noteText
      || tithiRule.current_tithi;
    setTextIfExists("tithi-badge", tithiLabel);
    setTextIfExists("ring-tithi-label", tithiLabel);

    const vratLabel = activeRule?.vrat_text
      || (dayInfo.ekadashi?.name
        ? `${dayInfo.ekadashi.name}${dayInfo.ekadashi.paran ? ` • পারণ: ${dayInfo.ekadashi.paran}` : ""}`
        : (dayInfo.noteText || upcoming.name));
    setTextIfExists("today-vrat", vratLabel);

    const scheduleLabel = activeRule?.tithi_schedule
      || (dayInfo.noteText ? `${dayInfo.headerDate} — ${dayInfo.noteText}` : tithiRule.current_tithi);
    setTextIfExists("today-tithi", scheduleLabel);
    setTextIfExists("autoTithiStatus", scheduleLabel);

    setTextIfExists("today-nakshatra", activeRule?.nakshatra_schedule || tithiRule.nakshatra);
    setTextIfExists("today-paran", activeRule?.paran_time || dayInfo.ekadashi?.paran || upcoming.paran);

    setTextIfExists("upcoming-brata-name", upcoming.name);
    setTextIfExists("upcoming-brata-date", upcoming.date);
    setTextIfExists("upcoming-brata-paran", upcoming.paran);
    setTextIfExists("upcoming-brata-mantra", upcoming.mantra || upcoming.brata_samorpon_mantra);
    setTextIfExists("upcoming-paran-mantra", upcoming.paran_mantra);

    const msgs = Array.isArray(data.auto_messages) && data.auto_messages.length > 0
      ? data.auto_messages
      : (Array.isArray(data.daily_auto_messages) ? data.daily_auto_messages : []);
    const dayNum = Math.abs(new Date(`${dateKey}T00:00:00Z`).getUTCDate() || 0);
    const bani = activeRule?.bani_text || (msgs.length ? msgs[dayNum % msgs.length] : "");

    if (bani) {
      setHtmlIfExists("auto-vaishnava-daily-msg", `<strong>🕉️ আজকের বৈষ্ণবীয় বার্তা:</strong> ${bani}`);
      setTextIfExists("manager-daily-bani", `🙏 "${bani}"`);
    }

    setTextIfExists("bibidho-jatra-jogini", bibidho.jatra_jogini);
    setTextIfExists("bibidho-dik-shul", bibidho.dik_shul);
    setTextIfExists("bibidho-shubhokormo", bibidho.shubhokormo);
    setTextIfExists("bibidho-bibaho", bibidho.bibaho);

    fillPlaceholders(data);

    if (typeof global.applyExternalFeedPayload === "function") {
      try { global.applyExternalFeedPayload(data, dateKey, activeRule); } catch (_) {}
    }

    try {
      global.dispatchEvent(new CustomEvent("panjika:synced", { detail: { data, dateKey, tz } }));
    } catch (_) {}

    if (meta.schema_version) {
      document.documentElement.dataset.panjikaSchema = meta.schema_version;
    }
  }

  function updateSyncStatusBadge(htmlText) {
    const el = document.getElementById("external-sync-status");
    if (el) el.innerHTML = htmlText;
    const pjEl = document.getElementById("pj-sync-status");
    if (pjEl) pjEl.textContent = htmlText.replace(/<[^>]+>/g, "");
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
        updateSyncStatusBadge("<strong>সিঙ্ক স্ট্যাটাস:</strong> অফলাইন মোড — সংরক্ষিত ডেটা সক্রিয়");
        return cached?.data || null;
      }

      for (const source of SOURCES) {
        try {
          const sep = source.includes("?") ? "&" : "?";
          const url = force ? `${source}${sep}_ts=${Date.now()}` : source;
          const res = await fetch(url, { cache: "no-store" });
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

          const yearLabel = getYearEditorConfig(json).activeBanglaYear;
          const verLabel = saved.version ? ` (v${saved.version})` : "";
          updateSyncStatusBadge(
            `<strong>সিঙ্ক স্ট্যাটাস:</strong> ✓ ${yearLabel} বঙ্গাব্দ সক্রিয়${verLabel} • ${saved.syncedAtLocal}`
          );
          return json;
        } catch (_) {}
      }

      if (cached && cached.data) {
        updateSyncStatusBadge(`<strong>সিঙ্ক স্ট্যাটাস:</strong> ক্যাশ ডেটা সক্রিয় (${cached.syncedAtLocal || "সংরক্ষিত"})`);
        return cached.data;
      }

      updateSyncStatusBadge("<strong>সিঙ্ক স্ট্যাটাস:</strong> লোকাল ডিফল্ট মোড সক্রিয়");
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

  setInterval(() => {
    if (document.visibilityState === "visible") {
      syncFromSources(true);
    }
  }, 10 * 60 * 1000);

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

  const api = {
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
    getCached: () => readCache(),
    getStatus: () => {
      const cached = readCache();
      const tz = getActiveTimezone(cached?.data);
      const cfg = getYearEditorConfig(cached?.data);
      return {
        hasCachedData: Boolean(cached?.data),
        sourceUrl: cached?.sourceUrl || null,
        version: cached?.version || null,
        activeBanglaYear: cfg.activeBanglaYear,
        yearEndIso: cfg.yearEndIso,
        effectiveDateKey: resolveEffectiveDateKey(cached?.data, tz),
        syncedAtLocal: cached?.syncedAtLocal || null
      };
    }
  };

  global.panjikaAutoSync = api;
  global.PanjikaAutoSync = api;
})(window);
