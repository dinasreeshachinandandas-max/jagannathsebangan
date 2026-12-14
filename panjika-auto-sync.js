<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title id="page-title">শ্রী শ্রী জগন্নাথ সেবাঙ্গন - বিশুদ্ধ বৈষ্ণবীয় পঞ্জিকা (১৪৩৩)</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;600;700&family=Noto+Sans+Devanagari:wght@400;600;700&family=Noto+Sans:wght@400;600;700&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Hind Siliguri', 'Noto Sans Devanagari', 'Noto Sans', sans-serif; }
    .red-mark-dot {
      width: 7px;
      height: 7px;
      border-radius: 9999px;
      background-color: #dc2626;
      display: inline-block;
    }
  </style>
</head>
<body class="bg-amber-50 min-h-screen text-gray-800 pb-24">

  <!-- Header Section -->
  <header class="bg-gradient-to-r from-red-700 to-amber-800 text-white text-center py-5 shadow-lg rounded-b-3xl px-4">
    <h1 id="app-main-title" class="text-2xl font-bold">শ্রী শ্রী জগন্নাথ সেবাঙ্গন</h1>
    <p id="app-subtitle" class="text-xs sm:text-sm opacity-90">বিশুদ্ধ বৈষ্ণবীয় পঞ্জিকা — ১৪৩৩ বঙ্গাব্দ ও ২০২৬-২০২৭ খ্রিস্টাব্দ</p>

    <div class="mt-2.5 flex flex-wrap items-center justify-center gap-2 text-xs">
      <span id="network-status-pill" class="bg-emerald-600/90 text-white px-2.5 py-0.5 rounded-full font-semibold">
        ● অনলাইন
      </span>
      <span id="auto-sync-status" class="text-amber-200 font-semibold">
        ↻ আপনার JSON ডেটা অনুযায়ী সিঙ্ক সক্রিয়
      </span>
      <span id="active-district-badge" class="bg-black/25 text-white px-2.5 py-0.5 rounded-full font-semibold">
        📍 নোয়াখালী / সেনবাগ
      </span>
    </div>

    <!-- দ্রুত ভাষা পরিবর্তন বার -->
    <div class="mt-3 flex items-center justify-center gap-2 text-xs">
      <label for="header-lang-select" id="lbl-quick-lang" class="font-semibold text-amber-100">🌐 ভাষা:</label>
      <select id="header-lang-select" class="bg-white text-gray-900 font-bold rounded-lg px-2.5 py-1 shadow-sm focus:outline-none">
        <option value="bn" selected>বাংলা (Bangla)</option>
        <option value="en">English (ইংরেজি)</option>
        <option value="hi">हिन्दी (Hindi)</option>
        <option value="sa">संस्कृतम् (Sanskrit)</option>
        <option value="ar">العربية (Arabic)</option>
        <option value="es">Español (Spanish)</option>
        <option value="fr">Français (French)</option>
        <option value="de">Deutsch (German)</option>
        <option value="ja">日本語 (Japanese)</option>
        <option value="custom">অন্য যেকোনো ভাষা (Custom Code)...</option>
      </select>
    </div>
  </header>

  <!-- Main Container -->
  <main class="max-w-md mx-auto px-4 mt-6 space-y-6">

    <!-- View 1: Overview (এক নজরে) -->
    <section id="view-overview" class="space-y-6">
      <div class="bg-white rounded-2xl shadow-md p-6 border border-amber-200 text-center relative overflow-hidden">
        <div id="today-badge-text" class="bg-red-100 text-red-800 text-xs font-bold uppercase px-3 py-1 rounded-full inline-block mb-2">
          আজকের তিথি ও পঞ্জিকা
        </div>
        <h2 class="text-3xl font-bold text-red-700 my-1" id="today-date">১৪ ডিসেম্বর ২০২৬</h2>
        <p class="text-base font-semibold text-gray-600" id="bangla-date-line">২৭ অগ্রহায়ণ ১৪৩৩ বঙ্গাব্দ | বিশুদ্ধ বৈষ্ণবীয় পঞ্জিকা</p>
        <p id="today-panjika-note" class="text-xs text-amber-900 font-semibold mt-1">সাধভক্ষণ • বৈষ্ণব নিত্যসেবা ও হরিনাম জপ</p>

        <div class="mt-3 flex items-center justify-center gap-2 text-xs">
          <label for="quick-district-select" id="lbl-district-short" class="font-semibold text-gray-600">অঞ্চল/জেলা:</label>
          <select id="quick-district-select" class="bg-amber-50 border border-amber-300 rounded-lg px-2.5 py-1 font-bold text-amber-950 focus:outline-none focus:border-red-600">
            <option value="noakhali" selected>নোয়াখালী / সেনবাগ</option>
            <option value="chattogram">চট্টগ্রাম</option>
            <option value="dhaka">ঢাকা</option>
            <option value="sylhet">সিলেট</option>
            <option value="rajshahi">রাজশাহী</option>
            <option value="khulna">খুলনা</option>
            <option value="barishal">বরিশাল</option>
            <option value="rangpur">রংপুর</option>
            <option value="mymensingh">ময়মনসিংহ</option>
          </select>
        </div>

        <hr class="my-4 border-amber-100">

        <div class="grid grid-cols-2 gap-3 text-sm">
          <div class="bg-amber-50 p-3 rounded-xl border border-amber-200">
            <span class="block text-gray-500 text-xs"><span id="lbl-sunrise">সূর্যোদয়</span> (<span id="sunrise-district-label">নোয়াখালী</span>)</span>
            <span class="font-bold text-amber-900" id="sunrise-time">০৬:২৭ AM</span>
          </div>
          <div class="bg-amber-50 p-3 rounded-xl border border-amber-200">
            <span class="block text-gray-500 text-xs"><span id="lbl-sunset">সূর্যাস্ত</span> (<span id="sunset-district-label">নোয়াখালী</span>)</span>
            <span class="font-bold text-amber-900" id="sunset-time">০৫:১২ PM</span>
          </div>
        </div>

        <div class="mt-4 bg-orange-600 text-white p-3 rounded-xl shadow-sm text-xs sm:text-sm font-semibold flex flex-col gap-1">
          <div class="flex items-center justify-center gap-1.5 flex-wrap">
            <span id="lbl-next-ekadashi">🌸 আগামী একাদশী:</span>
            <span id="next-ekadashi">মোক্ষদা একাদশী (২০ ডিসেম্বর ২০২৬)</span>
          </div>
          <span id="next-parana-hint" class="text-[11px] text-amber-100 font-normal">
            পারণ: ২১ ডিসেম্বর প্রাতঃ নির্ধারিত সময়ে
          </span>
        </div>
      </div>

      <div class="bg-white rounded-2xl shadow-md p-5 border border-amber-200">
        <div class="flex items-center justify-between mb-3">
          <h3 id="lbl-upcoming-heading" class="text-lg font-bold text-gray-800 flex items-center gap-2">
            📅 আসন্ন ব্রত ও পূজা-পার্বণ সূচি
          </h3>
          <button type="button" id="manual-refresh-btn" class="text-xs bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold px-2.5 py-1 rounded-lg">
            ↻ এখনই সিঙ্ক
          </button>
        </div>
        <div id="upcoming-events-list" class="space-y-3 text-sm"></div>
      </div>

      <div class="bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl shadow-md p-5 border border-orange-200 text-center">
        <h3 id="lbl-daily-mantra" class="text-sm font-bold text-red-800 uppercase tracking-wide mb-2">🙏 আজকের বৈষ্ণবীয় বার্তা ও মহামন্ত্র</h3>
        <p id="mantra-text" class="text-base sm:text-lg font-bold text-gray-900">
          "হরে কৃষ্ণ হরে কৃষ্ণ কৃষ্ণ কৃষ্ণ হরে হরে<br>হরে রাম হরে রাম রাম রাম হরে হরে"
        </p>
        <p id="mantra-subtext" class="text-xs text-gray-700 mt-2">
          “ওঁ কেশবায় নমঃ” স্মরণে উর্ধ্বপুণ্ড্র বৈষ্ণব তিলক ধারণ করুন; হরিনাম জপ, তুলসী সেবা ও ভগবৎ প্রসাদে চিত্ত শুদ্ধ রাখুন।
        </p>
      </div>
    </section>

    <!-- View 2: Calendar -->
    <section id="view-calendar" class="hidden space-y-4">
      <div class="bg-white rounded-2xl shadow-md p-5 border border-amber-200">
        <div class="flex items-center justify-between gap-2 mb-3">
          <h3 id="lbl-calendar-heading" class="text-lg font-bold text-red-800">🗓️ মাসিক বৈষ্ণবীয় ও ছুটি ক্যালেন্ডার</h3>
          <div class="flex items-center gap-1.5">
            <button type="button" id="prev-month-btn" class="px-2 py-1 text-xs font-bold bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-lg">◀</button>
            <span id="calendar-month-label" class="text-xs font-bold bg-amber-100 text-amber-900 px-3 py-1 rounded-full"></span>
            <button type="button" id="next-month-btn" class="px-2 py-1 text-xs font-bold bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-lg">▶</button>
          </div>
        </div>

        <div class="mb-3 flex items-center justify-between gap-2 bg-amber-50 p-2 rounded-xl border border-amber-200 text-xs">
          <label for="calendar-month-picker" id="lbl-pick-month" class="font-semibold text-amber-950">নির্দিষ্ট মাস দেখুন:</label>
          <select id="calendar-month-picker" class="bg-white border border-amber-300 rounded-lg px-2 py-1 font-bold text-red-800">
            <option value="2026-12">ডিসেম্বর ২০২৬ (অগ্রহায়ণ-পৌষ ১৪৩৩)</option>
            <option value="2027-01">জানুয়ারি ২০২৭ (পৌষ-মাঘ ১৪৩৩)</option>
            <option value="2027-02">ফেব্রুয়ারি ২০২৭ (মাঘ-ফাল্গুন ১৪৩৩)</option>
            <option value="2027-03">মার্চ ২০২৭ (ফাল্গুন-চৈত্র ১৪৩৩)</option>
            <option value="2027-04">এপ্রিল ২০২৭ (চৈত্র-বৈশাখ ১৪৩৩-১৪৩৪)</option>
          </select>
        </div>

        <div id="weekdays-row" class="grid grid-cols-7 gap-1 text-center text-xs font-bold text-amber-900 mb-2">
          <div>রবি</div><div>সোম</div><div>মঙ্গল</div><div>বুধ</div><div>বৃহঃ</div><div>শুক্র</div><div>শনি</div>
        </div>
        <div id="calendar-days-grid" class="grid grid-cols-7 gap-1.5 text-center text-sm"></div>

        <div class="mt-3 pt-3 border-t border-amber-100 flex flex-wrap gap-3 text-[11px] text-gray-600">
          <span class="flex items-center gap-1.5">
            <span class="w-3 h-3 rounded bg-red-700 inline-block"></span>
            <span id="legend-today">আজকের দিন</span>
          </span>
          <span class="flex items-center gap-1.5">
            <span class="w-3 h-3 rounded border-2 border-red-600 bg-red-50 inline-flex items-center justify-center">
              <span class="red-mark-dot"></span>
            </span>
            <span id="legend-redmark">পর্ব / ছুটি / তিথি (লাল মার্ক)</span>
          </span>
        </div>
      </div>

      <div class="bg-white rounded-2xl shadow-md p-5 border border-red-200">
        <div class="flex items-center justify-between gap-2 mb-3">
          <h4 id="parva-desc-title" class="text-base font-bold text-red-800">📜 পর্ব, ছুটি ও তিথির বর্ণনা</h4>
          <button type="button" id="show-month-parvas-btn" class="text-[11px] bg-red-50 hover:bg-red-100 text-red-700 font-bold px-2.5 py-1 rounded-lg border border-red-200 shrink-0">
            মাসের সব পর্ব দেখুন
          </button>
        </div>
        <div id="parva-description-box" class="space-y-2.5 text-xs text-gray-700"></div>
      </div>
    </section>

    <!-- View 3: Vrat & Panjika -->
    <section id="view-vrat" class="hidden space-y-4 text-sm">
      <div class="bg-white rounded-2xl shadow-md p-4 border border-amber-200 flex items-center justify-between gap-2 text-xs">
        <label for="panjika-month-filter" id="lbl-filter-month" class="font-bold text-red-800">🗓️ মাস অনুযায়ী পঞ্জিকা ও ব্রত:</label>
        <select id="panjika-month-filter" class="bg-amber-50 border border-amber-300 rounded-lg px-2.5 py-1.5 font-bold text-gray-800">
          <option value="all">সব মাস (১৪৩৩ বঙ্গাব্দ)</option>
          <option value="2026-12">ডিসেম্বর ২০২৬</option>
          <option value="2027-01">জানুয়ারি ২০২৭</option>
          <option value="2027-02">ফেব্রুয়ারি ২০২৭</option>
          <option value="2027-03">মার্চ ২০২৭</option>
          <option value="2027-04">এপ্রিল ২০২৭</option>
        </select>
      </div>

      <div class="bg-white rounded-2xl shadow-md p-5 border border-amber-200 space-y-3">
        <h3 id="lbl-lunar-heading" class="text-lg font-bold text-red-800">🌕 অমাবস্যা ও পূর্ণিমা নির্ঘণ্ট (১৪৩৩)</h3>
        <div id="lunar-tithi-list" class="space-y-2"></div>
      </div>

      <div class="bg-white rounded-2xl shadow-md p-5 border border-amber-200 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <h3 id="lbl-vrat-heading" class="text-lg font-bold text-red-800">📖 একাদশী, ব্রত ও পারণের সময়</h3>
          <span id="vrat-district-tag" class="text-[11px] font-bold bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded-full">নোয়াখালী</span>
        </div>
        <div id="vrat-parana-list" class="space-y-2.5"></div>
        <div class="p-3 bg-amber-50 rounded-xl border border-amber-200">
          <p id="lbl-mantra-guide" class="font-bold text-gray-800">ব্রত সমর্পণ ও পারণকালীন মন্ত্র</p>
          <p id="vrat-mantra-body" class="text-xs text-gray-700 mt-1 leading-relaxed"></p>
        </div>
      </div>

      <div class="bg-white rounded-2xl shadow-md p-5 border border-red-200 space-y-3">
        <h3 id="lbl-parva-list-heading" class="text-lg font-bold text-red-800">🚩 পূজা-পার্বণ, আচার্য তিথি ও বিশেষ পর্ব</h3>
        <div id="special-parva-list" class="space-y-2.5"></div>
      </div>
    </section>

    <!-- View 4: Settings -->
    <section id="view-settings" class="hidden bg-white rounded-2xl shadow-md p-5 border border-amber-200 space-y-4 text-sm">
      <h3 id="lbl-settings-heading" class="text-lg font-bold text-red-800">⚙️ ভাষা, অঞ্চল, অটো-আপডেট ও অফলাইন সেটিংস</h3>

      <div class="p-3 bg-amber-50 rounded-xl border border-amber-200 space-y-2">
        <p class="font-bold text-gray-900 text-xs">⚡ স্বয়ংক্রিয় অটো-আপডেট সিস্টেম</p>
        <p id="auto-sync-detail" class="text-xs text-gray-700">আপনার JSON ফাইল ও ক্যাশ থেকে প্রতি ১০ মিনিটে রিমোট সিঙ্ক এবং প্রতি মিনিটে তিথি/সময় আপডেট হয়।</p>
        <div class="flex gap-2 pt-1">
          <button type="button" id="force-sync-now-btn" class="flex-1 py-2 px-3 rounded-lg bg-red-700 hover:bg-red-800 text-white font-bold text-xs">
            ↻ এখনই আপডেট চেক করুন
          </button>
        </div>
      </div>

      <div class="p-3 bg-amber-50 rounded-xl border border-amber-200 space-y-2.5">
        <p id="lbl-lang-box-title" class="font-bold text-gray-900 text-xs">🌐 যেকোনো ভাষায় রূপান্তর (Online Live + Offline Cache)</p>
        <div class="grid grid-cols-2 gap-2">
          <select id="settings-lang-select" class="px-2.5 py-1.5 text-xs bg-white border border-amber-300 rounded-lg font-bold text-gray-900">
            <option value="bn">বাংলা (bn)</option>
            <option value="en">English (en)</option>
            <option value="hi">हिन्दी (hi)</option>
            <option value="sa">संस्कृतम् (sa)</option>
            <option value="ar">العربية (ar)</option>
            <option value="es">Español (es)</option>
            <option value="fr">Français (fr)</option>
            <option value="de">Deutsch (de)</option>
            <option value="ja">日本語 (ja)</option>
            <option value="custom">কাস্টম কোড...</option>
          </select>
          <input type="text" id="custom-lang-code" placeholder="যেমন: ta, te, ko, pt" class="px-2.5 py-1.5 text-xs bg-white border border-amber-300 rounded-lg">
        </div>
        <button type="button" id="apply-language-btn" class="w-full py-2 px-3 rounded-lg bg-amber-700 hover:bg-amber-800 text-white font-bold text-xs">
          ভাষা রূপান্তর প্রয়োগ ও অফলাইনে সংরক্ষণ করুন
        </button>
        <p id="lang-status-msg" class="text-[11px] text-gray-600"></p>
      </div>

      <div class="p-3 bg-amber-50 rounded-xl border border-amber-200 space-y-2">
        <label for="settings-district-select" id="lbl-district-settings" class="block font-bold text-gray-800 text-xs">
          📍 সূর্যোদয় ও সূর্যাস্তের অঞ্চল/জেলা
        </label>
        <select id="settings-district-select" class="w-full px-3 py-2 text-xs bg-white border border-amber-300 rounded-lg font-bold text-gray-900">
          <option value="noakhali">নোয়াখালী / সেনবাগ (UTC+06:00)</option>
          <option value="chattogram">চট্টগ্রাম (UTC+06:00)</option>
          <option value="dhaka">ঢাকা (UTC+06:00)</option>
          <option value="sylhet">সিলেট (UTC+06:00)</option>
          <option value="rajshahi">রাজশাহী (UTC+06:00)</option>
          <option value="khulna">খুলনা (UTC+06:00)</option>
          <option value="barishal">বরিশাল (UTC+06:00)</option>
          <option value="rangpur">রংপুর (UTC+06:00)</option>
          <option value="mymensingh">ময়মনসিংহ (UTC+06:00)</option>
        </select>
      </div>

      <label class="flex items-center justify-between p-3 bg-amber-50 rounded-xl border border-amber-200 cursor-pointer">
        <span id="lbl-auto-update" class="font-semibold">স্বয়ংক্রিয় ব্যাকগ্রাউন্ড অটো-আপডেট</span>
        <input type="checkbox" id="toggle-auto-update" checked class="w-4 h-4 accent-red-700">
      </label>

      <button type="button" id="reset-cache-btn" class="w-full py-2 px-3 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-xs">
        🔄 ক্যাশ রিসেট করে নতুনভাবে সিঙ্ক করুন
      </button>
      <div class="text-xs text-gray-500" id="last-synced-timestamp">পঞ্জিকা সংস্করণ: ১৪৩৩.৩.২ • সর্বশেষ সিঙ্ক: অপেক্ষমান</div>
    </section>

  </main>

  <!-- Bottom Navigation Bar -->
  <nav class="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around py-3 shadow-lg max-w-md mx-auto">
    <button type="button" data-nav="view-overview" class="nav-btn flex flex-col items-center text-red-700 font-bold text-xs">
      <span class="text-lg">🏠</span> <span class="nav-label">এক নজরে</span>
    </button>
    <button type="button" data-nav="view-calendar" class="nav-btn flex flex-col items-center text-gray-500 hover:text-red-700 text-xs">
      <span class="text-lg">📅</span> <span class="nav-label">ক্যালেন্ডার</span>
    </button>
    <button type="button" data-nav="view-vrat" class="nav-btn flex flex-col items-center text-gray-500 hover:text-red-700 text-xs">
      <span class="text-lg">📖</span> <span class="nav-label">ব্রতাদি</span>
    </button>
    <button type="button" data-nav="view-settings" class="nav-btn flex flex-col items-center text-gray-500 hover:text-red-700 text-xs">
      <span class="text-lg">⚙️</span> <span class="nav-label">সেটিংস</span>
    </button>
  </nav>

  <script>
    (function () {
      "use strict";

      // আপনার দেওয়া মূল JSON ডেটা (ডিসেম্বর ২০২৬-এর সম্পূর্ণ ৩১ দিনসহ)
      const USER_PANJIKA_JSON = {
        meta: {
          schema_version: "1433.3.2",
          title: "বিশুদ্ধ বৈষ্ণবীয় পঞ্জিকা — ১৪৩৩ বঙ্গাব্দ ও ২০২৬-২০২৭ খ্রিস্টাব্দ",
          international_title: "Vishuddha Vaishnava Panjika — 1433 BS & 2026-2027 CE",
          manager: "দীনশ্রী শচীনন্দন দাসানুদাস শ্রীবাস",
          organization: "শ্রী শ্রী জগন্নাথ সেবাঙ্গন ও রাধাকৃষ্ণ গৌর নিত্যানন্দ প্রেম সেবাকুঞ্জ",
          location: "উত্তর সাহাপুর, সেনবাগ, নোয়াখালী, বাংলাদেশ",
          contact: "01711369035",
          default_timezone: "Asia/Dhaka",
          lastUpdated: "২০২৬-১২-০৩",
          last_updated_iso: "2026-12-03T17:02:00+06:00"
        },
        era_and_year_config: {
          active_bangla_year: "১৪৩৩",
          year_end_iso: "2027-04-14",
          source_edition_note: "১৪৩৩ বঙ্গাব্দ — চৈত্র সমাপ্তি পর্যন্ত নির্ধারিত বাংলা তারিখ, পূজা-পার্বণ, ব্রত ও পারণের সময় স্থির থাকবে।"
        },
        calendar_config: {
          calendar_mode: "auto_daily_1433",
          reference_date: "2026-12-01",
          reference_bangla: "১৪ অগ্রহায়ণ ১৪৩৩",
          today_iso: "2026-12-03",
          today_bangla: "১৬ অগ্রহায়ণ ১৪৩৩ (বৃহস্পতিবার, ০৩ ডিসেম্বর ২০২৬)",
          poush_start_date: "2026-12-18",
          poush_start_bangla: "১ পৌষ ১৪৩৩",
          upcoming_brata: {
            name: "শ্রী শ্রী উৎপন্না একাদশী ব্রত",
            iso_date: "2026-12-04",
            date: "১৭ অগ্রহায়ণ ১৪৩৩ বঙ্গাব্দ, ০৪ ডিসেম্বর ২০২৬ খ্রিস্টাব্দ, শুক্রবার",
            paran: "পরদিন (বাংলাদেশ সময় অনুযায়ী) প্রাতঃ ০৮-১২ হতে ১০-১৬ মধ্যে",
            mantra: "অজ্ঞানতিমিরান্ধস্য ব্রতেনানেন কেশব। প্রসীদ সুমুখো নাথ প্রদোভব (প্রদীয়তাম) ॥",
            brata_samorpon_mantra: "অজ্ঞানতিমিরান্ধস্য ব্রতেনানেন কেশব। প্রসীদ সুমুখো নাথ প্রদোভব (প্রদীয়তাম) ॥",
            paran_mantra: "তব প্রসাদস্বীকারাং কৃতং যৎ পারণং ময়া। ব্রতেনানেন সন্তুষ্টঃ স্বতি ভক্তিং প্রয়চ্ছ মে ॥"
          }
        },
        daily_overrides: {
          "2026-12-02": {
            cutoff_time_24h: "15:16",
            before_cutoff: {
              tithi_name: "কৃষ্ণ নবমী তিথি",
              vrat_text: "বিকাল ০৩:১৬ পর্যন্ত কৃষ্ণ নবমী, পরে কৃষ্ণ দশমী — বৈষ্ণব নিত্যসেবা ও হরিনাম জপ",
              bani_text: "“ওঁ কেশবায় নমঃ” স্মরণে উর্ধ্বপুণ্ড্র বৈষ্ণব তিলক ধারণ করুন; হরিনাম জপ, তুলসী সেবা ও ভগবৎ প্রসাদে চিত্ত শুদ্ধ রাখুন।"
            },
            after_cutoff: {
              tithi_name: "কৃষ্ণ দশমী তিথি",
              vrat_text: "কৃষ্ণ দশমী তিথি — বৈষ্ণব নিত্যসেবা ও হরিনাম জপ",
              bani_text: "শ্রীগুরু ও বৈষ্ণব চরণের আশ্রয়ে নিয়মিত নাম-সংকীর্তন ও শাস্ত্র অধ্যয়ন জীবনকে আলোকিত করে।"
            }
          },
          "2026-12-03": {
            tithi_name: "কৃষ্ণ দশমী তিথি",
            vrat_text: "কৃষ্ণ দশমী — বৈষ্ণব নিত্যসেবা ও হরিনাম জপ (আগামীকাল শ্রী শ্রী উৎপন্না একাদশী)",
            bani_text: "যত্নপূর্বক হরিনাম জপ করুন, দয়া ও বিনয় বজায় রাখুন এবং সকলের মঙ্গল কামনা করুন। রাধে রাধে।"
          },
          "2026-12-04": {
            tithi_name: "শ্রী শ্রী উৎপন্না একাদশী ব্রত",
            vrat_text: "শ্রী শ্রী উৎপন্না একাদশী মহাব্রত",
            bani_text: "“ওঁ কেশবায় নমঃ” স্মরণে উর্ধ্বপুণ্ড্র বৈষ্ণব তিলক ধারণ করুন; হরিনাম জপ, তুলসী সেবা ও ভগবৎ প্রসাদে চিত্ত শুদ্ধ রাখুন।"
          }
        },
        bangla_calendar_1433: {
          December_2026: [
            { eng: "০১ ডিসেম্বর ২০২৬", bar: "মঙ্গলবার", bangla: "১৪ অগ্রহায়ণ ১৪৩৩", note: "" },
            { eng: "০২ ডিসেম্বর ২০২৬", bar: "বুধবার", bangla: "১৫ অগ্রহায়ণ ১৪৩৩", note: "কৃষ্ণ নবমী বিকাল ০৩:১৬ পর্যন্ত" },
            { eng: "০৩ ডিসেম্বর ২০২৬", bar: "বৃহস্পতিবার", bangla: "১৬ অগ্রহায়ণ ১৪৩৩", note: "কৃষ্ণ দশমী (বৈষ্ণব নিত্যসেবা ও হরিনাম জপ; আগামীকাল উৎপন্না একাদশী)" },
            { eng: "০৪ ডিসেম্বর ২০২৬", bar: "শুক্রবার", bangla: "১৭ অগ্রহায়ণ ১৪৩৩", note: "শ্রী শ্রী উৎপন্না একাদশী ব্রত (পারণ: প্রাতঃ ০৮-১২ হতে ১০-১৬)" },
            { eng: "০৫ ডিসেম্বর ২০২৬", bar: "শনিবার", bangla: "১৮ অগ্রহায়ণ ১৪৩৩", note: "উৎপন্না একাদশী পারণ ও শুভ বিবাহ" },
            { eng: "০৬ ডিসেম্বর ২০২৬", bar: "রবিবার", bangla: "১৯ অগ্রহায়ণ ১৪৩৩", note: "" },
            { eng: "০৭ ডিসেম্বর ২০২৬", bar: "সোমবার", bangla: "২০ অগ্রহায়ণ ১৪৩৩", note: "" },
            { eng: "০৮ ডিসেম্বর ২০২৬", bar: "মঙ্গলবার", bangla: "২১ অগ্রহায়ণ ১৪৩৩", note: "অমাবস্যা" },
            { eng: "০৯ ডিসেম্বর ২০২৬", bar: "বুধবার", bangla: "২২ অগ্রহায়ণ ১৪৩৩", note: "সাধভক্ষণ" },
            { eng: "১০ ডিসেম্বর ২০২৬", bar: "বৃহস্পতিবার", bangla: "২৩ অগ্রহায়ণ ১৪৩৩", note: "" },
            { eng: "১১ ডিসেম্বর ২০২৬", bar: "শুক্রবার", bangla: "২৪ অগ্রহায়ণ ১৪৩৩", note: "শুভ বিবাহ" },
            { eng: "১২ ডিসেম্বর ২০২৬", bar: "শনিবার", bangla: "২৫ অগ্রহায়ণ ১৪৩৩", note: "শুভ বিবাহ" },
            { eng: "১৩ ডিসেম্বর ২০২৬", bar: "রবিবার", bangla: "২৬ অগ্রহায়ণ ১৪৩৩", note: "শ্রী বীরচন্দ্র প্রভুর আবির্ভাব তিথি" },
            { eng: "১৪ ডিসেম্বর ২০২৬", bar: "সোমবার", bangla: "২৭ অগ্রহায়ণ ১৪৩৩", note: "সাধভক্ষণ" },
            { eng: "১৫ ডিসেম্বর ২০২৬", bar: "মঙ্গলবার", bangla: "২৮ অগ্রহায়ণ ১৪৩৩", note: "" },
            { eng: "১৬ ডিসেম্বর ২০২৬", bar: "বুধবার", bangla: "২৯ অগ্রহায়ণ ১৪৩৩", note: "বিজয় দিবস" },
            { eng: "১৭ ডিসেম্বর ২০২৬", bar: "বৃহস্পতিবার", bangla: "৩০ অগ্রহায়ণ ১৪৩৩", note: "" },
            { eng: "১৮ ডিসেম্বর ২০২৬", bar: "শুক্রবার", bangla: "১ পৌষ ১৪৩৩", note: "পৌষ মাস আরম্ভ" },
            { eng: "১৯ ডিসেম্বর ২০২৬", bar: "শনিবার", bangla: "২ পৌষ ১৪৩৩", note: "" },
            { eng: "২০ ডিসেম্বর ২০২৬", bar: "রবিবার", bangla: "৩ পৌষ ১৪৩৩", note: "মোক্ষদা একাদশী (৫১২৮ তম গীতা জয়ন্তী)" },
            { eng: "২১ ডিসেম্বর ২০২৬", bar: "সোমবার", bangla: "৪ পৌষ ১৪৩৩", note: "মোক্ষদা একাদশী পারণ" },
            { eng: "২২ ডিসেম্বর ২০২৬", bar: "মঙ্গলবার", bangla: "৫ পৌষ ১৪৩৩", note: "" },
            { eng: "২৩ ডিসেম্বর ২০২৬", bar: "বুধবার", bangla: "৬ পৌষ ১৪৩৩", note: "" },
            { eng: "২৪ ডিসেম্বর ২০২৬", bar: "বৃহস্পতিবার", bangla: "৭ পৌষ ১৪৩৩", note: "পূর্ণিমা" },
            { eng: "২৫ ডিসেম্বর ২০২৬", bar: "শুক্রবার", bangla: "৮ পৌষ ১৪৩৩", note: "" },
            { eng: "২৬ ডিসেম্বর ২০২৬", bar: "শনিবার", bangla: "৯ পৌষ ১৪৩৩", note: "" },
            { eng: "২৭ ডিসেম্বর ২০২৬", bar: "রবিবার", bangla: "১০ পৌষ ১৪৩৩", note: "" },
            { eng: "২৮ ডিসেম্বর ২০২৬", bar: "সোমবার", bangla: "১১ পৌষ ১৪৩৩", note: "" },
            { eng: "২৯ ডিসেম্বর ২০২৬", bar: "মঙ্গলবার", bangla: "১২ পৌষ ১৪৩৩", note: "" },
            { eng: "৩০ ডিসেম্বর ২০২৬", bar: "বুধবার", bangla: "১৩ পৌষ ১৪৩৩", note: "" },
            { eng: "৩১ ডিসেম্বর ২০২৬", bar: "বৃহস্পতিবার", bangla: "১৪ পৌষ ১৪৩৩", note: "" }
          ]
        },
        ekadashi_1433: [
          { month: "বৈশাখ ১৪৩৩", paksha: "কৃষ্ণপক্ষ", name: "বরূথিনী একাদশী", date: "১৩ এপ্রিল ২০২৬", paran: "১৪ এপ্রিল সকাল ০৬:০০ - ০৯:৪৫" },
          { month: "বৈশাখ ১৪৩৩", paksha: "শুক্লপক্ষ", name: "মোহিনী একাদশী", date: "২৭ এপ্রিল ২০২৬", paran: "২৮ এপ্রিল সকাল ০৫:৫০ - ০৯:৪০" },
          { month: "জ্যৈষ্ঠ ১৪৩৩", paksha: "কৃষ্ণপক্ষ", name: "অপরা একাদশী", date: "১৩ মে ২০২৬", paran: "১৪ মে সকাল ০৫:৪০ - ০৯:৩৫" },
          { month: "জ্যৈষ্ঠ ১৪৩৩", paksha: "শুক্লপক্ষ", name: "নির্জলা একাদশী", date: "২৭ মে ২০২৬", paran: "২৮ মে সকাল ০৫:৩৫ - ০৯:৩০" },
          { month: "আষাঢ় ১৪৩৩", paksha: "কৃষ্ণপক্ষ", name: "যোগিনী একাদশী", date: "১১ জুন ২০২৬", paran: "১২ জুন সকাল ০৫:৩২ - ০৯:৩০" },
          { month: "আষাঢ় ১৪৩৩", paksha: "শুক্লপক্ষ", name: "শয়নী একাদশী", date: "২৫ জুন ২০২৬", paran: "২৬ জুন সকাল ০৫:৩৪ - ০৯:৩২" },
          { month: "শ্রাবণ ১৪৩৩", paksha: "কৃষ্ণপক্ষ", name: "কামিকা একাদশী", date: "১০ জুলাই ২০২৬", paran: "১১ জুলাই সকাল ০৫:৪০ - ০৯:৩৬" },
          { month: "শ্রাবণ ১৪৩৩", paksha: "শুক্লপক্ষ", name: "পবিত্রা / পুত্রদা একাদশী", date: "২৫ জুলাই ২০২৬", paran: "২৬ জুলাই সকাল ০৫:৪৫ - ০৯:৪০" },
          { month: "ভাদ্র ১৪৩৩", paksha: "কৃষ্ণপক্ষ", name: "অজা একাদশী", date: "৮ আগস্ট ২০২৬", paran: "৯ আগস্ট সকাল ০৫:৫০ - ০৯:৪৫" },
          { month: "ভাদ্র ১৪৩৩", paksha: "শুক্লপক্ষ", name: "পার্শ্ব পরিবর্তিনী একাদশী", date: "২৩ আগস্ট ২০২৬", paran: "২৪ আগস্ট সকাল ০৫:৫৫ - ০৯:৪৮" },
          { month: "আশ্বিন ১৪৩৩", paksha: "কৃষ্ণপক্ষ", name: "ইন্দিরা একাদশী", date: "৭ সেপ্টেম্বর ২০২৬", paran: "৮ সেপ্টেম্বর সকাল ০৫:৫৮ - ০৯:৫০" },
          { month: "আশ্বিন ১৪৩৩", paksha: "শুক্লপক্ষ", name: "পাশাঙ্কুশা একাদশী", date: "২২ সেপ্টেম্বর ২০২৬", paran: "২৩ সেপ্টেম্বর সকাল ০৬:০২ - ০৯:৫২" },
          { month: "কার্তিক ১৪৩৩", paksha: "কৃষ্ণপক্ষ", name: "রমা একাদশী", date: "৬ অক্টোবর ২০২৬", paran: "৭ অক্টোবর সকাল ০৬:০৬ - ০৯:৫৫" },
          { month: "কার্তিক ১৪৩৩", paksha: "শুক্লপক্ষ", name: "উত্থান / প্রবোধিনী একাদশী", date: "২০ অক্টোবর ২০২৬", paran: "২১ অক্টোবর সকাল ০৬:১২ - ০৯:৫৮" },
          { month: "অগ্রহায়ণ ১৪৩৩", paksha: "কৃষ্ণপক্ষ", name: "শ্রী শ্রী উৎপন্না একাদশী ব্রত", date: "০৪ ডিসেম্বর ২০২৬", paran: "পরদিন (বাংলাদেশ সময় অনুযায়ী) প্রাতঃ ০৮-১২ হতে ১০-১৬ মধ্যে" },
          { month: "পৌষ ১৪৩৩", paksha: "শুক্লপক্ষ", name: "মোক্ষদা একাদশী", date: "২০ ডিসেম্বর ২০২৬", paran: "২১ ডিসেম্বর প্রাতঃ নির্ধারিত সময়ে" },
          { month: "পৌষ ১৪৩৩", paksha: "কৃষ্ণপক্ষ", name: "সফলা একাদশী", date: "৩ জানুয়ারি ২০২৭", paran: "৪ জানুয়ারি প্রাতঃ নির্ধারিত সময়ে" },
          { month: "পৌষ ১৪৩৩", paksha: "শুক্লপক্ষ", name: "পুত্রদা একাদশী", date: "১৮ জানুয়ারি ২০২৭", paran: "১৯ জানুয়ারি প্রাতঃ নির্ধারিত সময়ে" },
          { month: "মাঘ ১৪৩৩", paksha: "কৃষ্ণপক্ষ", name: "ষট্‌তিলা একাদশী", date: "২ ফেব্রুয়ারি ২০২৭", paran: "৩ ফেব্রুয়ারি প্রাতঃ নির্ধারিত সময়ে" },
          { month: "মাঘ ১৪৩৩", paksha: "শুক্লপক্ষ", name: "ভৈমী / জয়া একাদশী", date: "১৭ ফেব্রুয়ারি ২০২৭", paran: "১৮ ফেব্রুয়ারি প্রাতঃ নির্ধারিত সময়ে" },
          { month: "ফাল্গুন ১৪৩৩", paksha: "কৃষ্ণপক্ষ", name: "বিজয়া একাদশী", date: "৩ মার্চ ২০২৭", paran: "৪ মার্চ প্রাতঃ নির্ধারিত সময়ে" },
          { month: "ফাল্গুন ১৪৩৩", paksha: "শুক্লপক্ষ", name: "আমলকী একাদশী", date: "১৯ মার্চ ২০২৭", paran: "২০ মার্চ প্রাতঃ নির্ধারিত সময়ে" },
          { month: "চৈত্র ১৪৩৩", paksha: "কৃষ্ণপক্ষ", name: "পাপমোচনী একাদশী", date: "২ এপ্রিল ২০২৭", paran: "৩ এপ্রিল প্রাতঃ নির্ধারিত সময়ে" }
        ],
        purnima_amavasya_1433: [
          { month: "বৈশাখ ১৪৩৩", tithi: "বৈশাখী পূর্ণিমা / অমাবস্যা", purnima: "১ মে ২০২৬", amavasya: "১৬ মে ২০২৬" },
          { month: "জ্যৈষ্ঠ ১৪৩৩", tithi: "স্নানযাত্রা পূর্ণিমা / অমাবস্যা", purnima: "৩১ মে ২০২৬", amavasya: "১৫ জুন ২০২৬" },
          { month: "আষাঢ় ১৪৩৩", tithi: "গুরু পূর্ণিমা / অমাবস্যা", purnima: "২৯ জুন ২০২৬", amavasya: "১৪ জুলাই ২০২৬" },
          { month: "শ্রাবণ ১৪৩৩", tithi: "ঝুলন পূর্ণিমা / অমাবস্যা", purnima: "২৯ জুলাই ২০২৬", amavasya: "১২ আগস্ট ২০২৬" },
          { month: "ভাদ্র ১৪৩৩", tithi: "পূর্ণিমা / অমাবস্যা", purnima: "২৮ আগস্ট ২০২৬", amavasya: "১১ সেপ্টেম্বর ২০২৬" },
          { month: "আশ্বিন ১৪৩৩", tithi: "কোজাগরী পূর্ণিমা / মহালয়া অমাবস্যা", purnima: "২৬ সেপ্টেম্বর ২০২৬", amavasya: "১০ অক্টোবর ২০২৬" },
          { month: "কার্তিক ১৪৩৩", tithi: "রাস পূর্ণিমা / দীপান্বিতা অমাবস্যা", purnima: "২৬ অক্টোবর ২০২৬", amavasya: "৯ নভেম্বর ২০২৬" },
          { month: "অগ্রহায়ণ ১৪৩৩", tithi: "পূর্ণিমা / অমাবস্যা", purnima: "২৪ ডিসেম্বর ২০২৬", amavasya: "৮ ডিসেম্বর ২০২৬" },
          { month: "পৌষ ১৪৩৩", tithi: "পৌষী পূর্ণিমা / অমাবস্যা", purnima: "২২ জানুয়ারি ২০২৭", amavasya: "৭ জানুয়ারি ২০২৭" },
          { month: "মাঘ ১৪৩৩", tithi: "মাঘী পূর্ণিমা / অমাবস্যা", purnima: "২০ ফেব্রুয়ারি ২০২৭", amavasya: "৬ ফেব্রুয়ারি ২০২৭" },
          { month: "ফাল্গুন ১৪৩৩", tithi: "দোল ও গৌরপূর্ণিমা / অমাবস্যা", purnima: "২২ মার্চ ২০২৭", amavasya: "৮ মার্চ ২০২৭" },
          { month: "চৈত্র ১৪৩৩", tithi: "চৈত্র পূর্ণিমা / অমাবস্যা", purnima: "২০ এপ্রিল ২০২৭", amavasya: "৬ এপ্রিল ২০২৭" }
        ],
        porbodin_1433: [
          { date: "১৪ এপ্রিল ২০২৬", name: "পহেলা বৈশাখ (নববর্ষ ১৪৩৩)", details: "নববর্ষের শুভ সূচনা, মঙ্গল প্রার্থনা ও হরিনাম সংকীর্তন।" },
          { date: "৩১ মে ২০২৬", name: "শ্রীজগন্নাথদেবের স্নানযাত্রা", details: "জ্যৈষ্ঠ পূর্ণিমা তিথিতে মহা-স্নানযাত্রা ও গজবেশ দর্শন।" },
          { date: "১৬ জুলাই ২০২৬", name: "শ্রীশ্রী রথযাত্রা মহোৎসব", details: "আষাঢ় শুক্লা দ্বিতীয়া তিথিতে রথযাত্রা ও ২৪ জুলাই উল্টো রথযাত্রা।" },
          { date: "4 সেপ্টেম্বর ২০২৬", name: "শ্রীকৃষ্ণ জন্মাষ্টমী ব্রত", details: "ভাদ্র কৃষ্ণা অষ্টমী তিথিতে ভগবান শ্রীকৃষ্ণের শুভ আবির্ভাব মহোৎসব।" },
          { date: "19 সেপ্টেম্বর ২০২৬", name: "শ্রীরাধাষ্টমী ব্রত", details: "ভাদ্র শুক্লা অষ্টমী তিথিতে শ্রীমতী রাধারাণীর শুভ আবির্ভাব তিথি।" },
          { date: "17 - 21 অক্টোবর ২০২৬", name: "শারদীয়া দুর্গোৎসব", details: "মহাষষ্ঠী থেকে বিজয়া দশমী পর্যন্ত শারদীয়া দুর্গাপূজা।" },
          { date: "9 নভেম্বর ২০২৬", name: "দীপাবলি ও শ্যামাপূজা", details: "কার্তিক অমাবস্যায় প্রদীপ দান, আকাশপ্রদীপ ও শ্যামাপূজা।" },
          { date: "১৩ ডিসেম্বর ২০২৬", name: "শ্রী বীরচন্দ্র প্রভুর আবির্ভাব তিথি", details: "২৬ অগ্রহায়ণ ১৪৩৩ — ভগবান শ্রীনিত্যানন্দ প্রভুর পুত্র ও বৈষ্ণব আচার্য।" },
          { date: "১৬ ডিসেম্বর ২০২৬", name: "মহান বিজয় দিবস", details: "২৯ অগ্রহায়ণ ১৪৩৩ — জাতীয় দিবস ও মঙ্গল প্রার্থনা।" },
          { date: "২০ ডিসেম্বর ২০২৬", name: "মোক্ষদা একাদশী ব্রত", details: "৩ পৌষ ১৪৩৩ — পৌষ শুক্ল একাদশী ব্রত ও ভগবত আরাধনা।" },
          { date: "১৪ জানুয়ারি ২০২৭", name: "মকর সংক্রান্তি / পৌষ সংক্রান্তি", details: "পুণ্যস্নান, তিল-গুড় দান, সাধু সেবা ও নামযজ্ঞ।" },
          { date: "১১ ফেব্রুয়ারি ২০২৭", name: "শ্রীপঞ্চমী (সরস্বতী পূজা)", details: "মাঘ শুক্লা পঞ্চমীতে বাগদেবী শ্রীশ্রী সরস্বতী পূজা।" },
          { date: "৬ মার্চ ২০২৭", name: "মহাশিবরাত্রি ব্রত", details: "ফাল্গুন কৃষ্ণা চতুর্দশীতে শিবরাত্রি ব্রত ও চার প্রহর পূজা।" },
          { date: "২২ মার্চ ২০২৭", name: "দোলযাত্রা ও শ্রীগৌরপূর্ণিমা", details: "৭ চৈত্র ১৪৩৩ — শ্রীচৈতন্য মহাপ্রভুর শুভ আবির্ভাব মহোৎসব।" }
        ],
        acharya_tithi_1433: [
          {
            name: "শ্রী বীরচন্দ্র প্রভু (আবির্ভাব)",
            date: "১৩ ডিসেম্বর ২০২৬ (২৬ অগ্রহায়ণ ১৪৩৩)",
            dateInfo: "১৩ ডিসেম্বর ২০২৬ (২৬ অগ্রহায়ণ ১৪৩৩)",
            note: "ভগবান শ্রীনিত্যানন্দ প্রভুর পুত্র ও মহাপ্রভুর প্রেমধারা বিস্তারে অগ্রগণ্য বৈষ্ণব আচার্য।"
          },
          {
            name: "শ্রী শ্রী অদ্বৈত আচার্য ও শ্রী শ্রী নিত্যানন্দ প্রভু (জয়ন্তী)",
            date: "১০ ও ১৯ ফেব্রুয়ারি ২০২৭",
            dateInfo: "১০ ও ১৯ ফেব্রুয়ারি ২০২৭",
            note: "পঞ্চতত্ত্বের বিভূতি—করুণা ও নামপ্রেমের আদর্শে বৈষ্ণব সমাজের প্রাণকেন্দ্র।"
          },
          {
            name: "শ্রী শ্রী গৌরাঙ্গ মহাপ্রভু (গৌরপূর্ণিমা)",
            date: "২২ মার্চ ২০২৭ (০৭ চৈত্র ১৪৩৩)",
            dateInfo: "২২ মার্চ ২০২৭ (০৭ চৈত্র ১৪৩৩)",
            note: "কলিযুগের যুগধর্ম হরিনাম সংকীর্তন প্রবর্তক শ্রীকৃষ্ণচৈতন্য মহাপ্রভুর আবির্ভাব মহোৎসব।"
          }
        ],
        dwadosh_tilak_and_mantras: {
          brata_samorpon_mantra: "অজ্ঞানতিমিরান্ধস্য ব্রতেনানেন কেশব। প্রসীদ সুমুখো নাথ প্রদোভব (প্রদীয়তাম) ॥",
          paran_mantra: "তব প্রসাদস্বীকারাং কৃতং যৎ পারণং ময়া। ব্রতেনানেন সন্তুষ্টঃ স্বতি ভক্তিং প্রয়চ্ছ মে ॥"
        }
      };

      const STORAGE_KEY = "panjika_1433_to_1434_cache";
      const AUTO_SYNC_PREF_KEY = "jsb_auto_sync_enabled_1433";
      const DISTRICT_KEY = "jsb_selected_district_1433";
      const LANG_KEY = "jsb_selected_lang_1433";
      const TRANS_CACHE_PREFIX = "jsb_lang_pack_1433_";
      const IDB_NAME = "VaishnavaPanjikaIDB_v1";
      const IDB_STORE = "panjika_records";

      const SOURCES = [
        "./panjika-data.json",
        "https://raw.githubusercontent.com/dinasreeshachinandas-max/jagannathsebangan/main/panjika-data.json",
        "https://jagannathsebangan.vercel.app/panjika-data.json"
      ];

      const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
      const BN_MONTHS = [
        "জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন",
        "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"
      ];
      const EN_MONTHS = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
      ];

      const DISTRICT_PROFILES = {
        noakhali:   { name: "নোয়াখালী / সেনবাগ", enName: "Noakhali / Senbagh", riseOffset: -5, sunsetOffset: -2 },
        chattogram: { name: "চট্টগ্রাম",          enName: "Chattogram",         riseOffset: -7, sunsetOffset: -4 },
        dhaka:      { name: "ঢাকা",               enName: "Dhaka",              riseOffset: 0,  sunsetOffset: 0  },
        sylhet:     { name: "সিলেট",             enName: "Sylhet",             riseOffset: -9, sunsetOffset: -7 },
        rajshahi:   { name: "রাজশাহী",           enName: "Rajshahi",           riseOffset: 7,  sunsetOffset: 7  },
        khulna:     { name: "খুলনা",             enName: "Khulna",             riseOffset: 4,  sunsetOffset: 5  },
        barishal:   { name: "বরিশাল",            enName: "Barishal",           riseOffset: 1,  sunsetOffset: 2  },
        rangpur:    { name: "রংপুর",             enName: "Rangpur",            riseOffset: 4,  sunsetOffset: 2  },
        mymensingh: { name: "ময়মনসিংহ",         enName: "Mymensingh",         riseOffset: -1, sunsetOffset: -1 }
      };

      const UI_DICTIONARY = {
        bn: {
          pageTitle: "শ্রী শ্রী জগন্নাথ সেবাঙ্গন - বিশুদ্ধ বৈষ্ণবীয় পঞ্জিকা (১৪৩৩)",
          mainTitle: "শ্রী শ্রী জগন্নাথ সেবাঙ্গন",
          subtitle: "বিশুদ্ধ বৈষ্ণবীয় পঞ্জিকা — ১৪৩৩ বঙ্গাব্দ ও ২০২৬-২০২৭ খ্রিস্টাব্দ",
          onlineBadge: "● অনলাইন",
          offlineBadge: "● অফলাইন মোড",
          quickLang: "🌐 ভাষা:",
          todayBadge: "আজকের তিথি ও পঞ্জিকা",
          districtShort: "অঞ্চল/জেলা:",
          sunrise: "সূর্যোদয়",
          sunset: "সূর্যাস্ত",
          nextEkadashi: "🌸 আগামী একাদশী:",
          upcomingHeading: "📅 আসন্ন ব্রত ও পূজা-পার্বণ সূচি",
          refreshBtn: "↻ এখনই সিঙ্ক",
          dailyMantra: "🙏 আজকের বৈষ্ণবীয় বার্তা ও মহামন্ত্র",
          calendarHeading: "🗓️ মাসিক বৈষ্ণবীয় ও ছুটি ক্যালেন্ডার",
          pickMonth: "নির্দিষ্ট মাস দেখুন:",
          weekdays: ["রবি", "সোম", "মঙ্গল", "বুধ", "বৃহঃ", "শুক্র", "শনি"],
          legendToday: "আজকের দিন",
          legendRedmark: "পর্ব / ছুটি / তিথি (লাল মার্ক)",
          showMonthParvas: "মাসের সব পর্ব দেখুন",
          filterMonth: "🗓️ মাস অনুযায়ী পঞ্জিকা ও ব্রত:",
          lunarHeading: "🌕 অমাবস্যা ও পূর্ণিমা নির্ঘণ্ট (১৪৩৩)",
          vratHeading: "📖 একাদশী, ব্রত ও পারণের সময়",
          mantraGuide: "ব্রত সমর্পণ ও পারণকালীন মন্ত্র",
          parvaListHeading: "🚩 পূজা-পার্বণ, আচার্য তিথি ও বিশেষ পর্ব",
          settingsHeading: "⚙️ ভাষা, অঞ্চল, অটো-আপডেট ও অফলাইন সেটিংস",
          langBoxTitle: "🌐 যেকোনো ভাষায় রূপান্তর (Online Live + Offline Cache)",
          applyLangBtn: "ভাষা রূপান্তর প্রয়োগ ও অফলাইনে সংরক্ষণ করুন",
          navLabels: ["এক নজরে", "ক্যালেন্ডার", "ব্রতাদি", "সেটিংস"]
        },
        en: {
          pageTitle: "Sri Sri Jagannath Sebangan - Vishuddha Vaishnava Panjika (1433)",
          mainTitle: "Sri Sri Jagannath Sebangan",
          subtitle: "Vishuddha Vaishnava Panjika — 1433 BS & 2026-2027 CE",
          onlineBadge: "● Online",
          offlineBadge: "● Offline Mode",
          quickLang: "🌐 Lang:",
          todayBadge: "Today's Tithi & Panjika",
          districtShort: "Region/District:",
          sunrise: "Sunrise",
          sunset: "Sunset",
          nextEkadashi: "🌸 Next Ekadashi:",
          upcomingHeading: "📅 Upcoming Vrat & Festival Schedule",
          refreshBtn: "↻ Sync Now",
          dailyMantra: "🙏 Today's Vaishnava Message & Mahamantra",
          calendarHeading: "🗓️ Monthly Vaishnava & Holiday Calendar",
          pickMonth: "Select Month:",
          weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
          legendToday: "Today",
          legendRedmark: "Parva / Holiday / Tithi (Red Mark)",
          showMonthParvas: "Show All in Month",
          filterMonth: "🗓️ Filter by Month:",
          lunarHeading: "🌕 Amavasya & Purnima Schedule (1433)",
          vratHeading: "📖 Ekadashi, Vrat & Parana Timings",
          mantraGuide: "Vrat Offering & Parana Mantras",
          parvaListHeading: "🚩 Festivals, Acharya Tithis & Special Parvas",
          settingsHeading: "⚙️ Language, Region, Auto-Update & Offline Settings",
          langBoxTitle: "🌐 Translate to Any Language (Online Live + Offline Cache)",
          applyLangBtn: "Apply Language & Save for Offline",
          navLabels: ["Overview", "Calendar", "Vrat", "Settings"]
        }
      };

      let activeCalendarDate = new Date();
      let activeData = USER_PANJIKA_JSON;
      let activeLangPack = null;
      let remoteSyncTimer = null;
      let minuteTickTimer = null;
      let isSyncingNow = false;

      function toBn(val) {
        return String(val ?? "").replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
      }

      function toEn(val) {
        return String(val ?? "").replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)));
      }

      function normalizeText(str) {
        return String(str || "").replace(/\s+/g, " ").trim();
      }

      function toIsoDate(dt) {
        const y = dt.getFullYear();
        const m = String(dt.getMonth() + 1).padStart(2, "0");
        const d = String(dt.getDate()).padStart(2, "0");
        return `${y}-${m}-${d}`;
      }

      function formatIsoToBnDateText(isoDate) {
        const parts = String(isoDate || "").split("-").map(Number);
        if (parts.length !== 3 || parts.some(Number.isNaN)) return "";
        const [y, m, d] = parts;
        const mName = BN_MONTHS[m - 1];
        if (!mName) return "";
        return `${toBn(String(d).padStart(2, "0"))} ${mName} ${toBn(y)}`;
      }

      function formatDisplayDate(dateObj) {
        const lang = getCurrentLang();
        if (lang === "en") {
          return `${dateObj.getDate()} ${EN_MONTHS[dateObj.getMonth()]} ${dateObj.getFullYear()}`;
        }
        return `${toBn(dateObj.getDate())} ${BN_MONTHS[dateObj.getMonth()]} ${toBn(dateObj.getFullYear())}`;
      }

      function formatMinutesToAmPm(totalMinutes) {
        const lang = getCurrentLang();
        const mins = ((totalMinutes % 1440) + 1440) % 1440;
        const h24 = Math.floor(mins / 60);
        const m = mins % 60;
        const period = h24 >= 12 ? "PM" : "AM";
        const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
        const hh = String(h12).padStart(2, "0");
        const mm = String(m).padStart(2, "0");
        return lang === "en" ? `${hh}:${mm} ${period}` : `${toBn(hh)}:${toBn(mm)} ${period}`;
      }

      function isAutoSyncEnabled() {
        try {
          const val = localStorage.getItem(AUTO_SYNC_PREF_KEY);
          return val === null ? true : val === "true";
        } catch (_) {
          return true;
        }
      }

      function setAutoSyncEnabled(enabled) {
        try {
          localStorage.setItem(AUTO_SYNC_PREF_KEY, String(Boolean(enabled)));
        } catch (_) {}
        const chk = document.getElementById("toggle-auto-update");
        if (chk) chk.checked = Boolean(enabled);
        configureAutoUpdateTimers();
      }

      function getCurrentLang() {
        try {
          return localStorage.getItem(LANG_KEY) || "bn";
        } catch (_) {
          return "bn";
        }
      }

      function saveCurrentLang(code) {
        try {
          localStorage.setItem(LANG_KEY, code);
        } catch (_) {}
      }

      function loadCachedLangPack(code) {
        try {
          const raw = localStorage.getItem(TRANS_CACHE_PREFIX + code);
          return raw ? JSON.parse(raw) : null;
        } catch (_) {
          return null;
        }
      }

      function saveCachedLangPack(code, pack) {
        try {
          localStorage.setItem(TRANS_CACHE_PREFIX + code, JSON.stringify(pack));
        } catch (_) {}
      }

      function getActiveDictionary() {
        const lang = getCurrentLang();
        if (lang === "en") return UI_DICTIONARY.en;
        if (lang !== "bn" && activeLangPack?.ui) return activeLangPack.ui;
        return UI_DICTIONARY.bn;
      }

      async function translateStringOnline(text, targetLang) {
        if (!text || targetLang === "bn") return text;
        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=bn|${encodeURIComponent(targetLang)}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error("Translation failed");
        const data = await res.json();
        const translated = data?.responseData?.translatedText;
        if (!translated || /MYMEMORY WARNING/i.test(translated)) return text;
        return translated;
      }

      async function prepareLanguagePack(langCode) {
        const cleanCode = String(langCode || "bn").trim().toLowerCase();
        const statusEl = document.getElementById("lang-status-msg");

        if (cleanCode === "bn" || cleanCode === "en") {
          activeLangPack = null;
          if (statusEl) {
            statusEl.textContent = cleanCode === "bn"
              ? "✓ বাংলা ভাষা সক্রিয় (১০০% অফলাইন সমর্থিত)।"
              : "✓ English active (100% offline supported).";
          }
          return cleanCode;
        }

        const cached = loadCachedLangPack(cleanCode);
        if (cached) activeLangPack = cached;

        if (navigator.onLine) {
          if (statusEl) statusEl.textContent = `⏳ "${cleanCode}" ভাষায় লাইভ অনুবাদ করা হচ্ছে...`;
          const base = UI_DICTIONARY.bn;
          const pack = { ui: { ...base } };
          const uiKeys = Object.keys(base).filter((k) => typeof base[k] === "string");
          for (const key of uiKeys) {
            try {
              pack.ui[key] = await translateStringOnline(base[key], cleanCode);
            } catch (_) {
              pack.ui[key] = cached?.ui?.[key] || base[key];
            }
          }
          try {
            pack.ui.weekdays = await Promise.all(
              base.weekdays.map((d, i) => translateStringOnline(d, cleanCode).catch(() => cached?.ui?.weekdays?.[i] || d))
            );
            pack.ui.navLabels = await Promise.all(
              base.navLabels.map((n, i) => translateStringOnline(n, cleanCode).catch(() => cached?.ui?.navLabels?.[i] || n))
            );
          } catch (_) {}
          activeLangPack = pack;
          saveCachedLangPack(cleanCode, pack);
          if (statusEl) statusEl.textContent = `✓ "${cleanCode}" ভাষা অনুবাদ ও অফলাইন ক্যাশে সংরক্ষিত হয়েছে।`;
        } else if (cached) {
          activeLangPack = cached;
          if (statusEl) statusEl.textContent = `✓ অফলাইন মোডে "${cleanCode}" ভাষার সংরক্ষিত প্যাক চালু হয়েছে।`;
        } else {
          activeLangPack = null;
          if (statusEl) statusEl.textContent = `⚠ অফলাইনে "${cleanCode}" ভাষার ক্যাশ পাওয়া যায়নি।`;
        }
        return cleanCode;
      }

      function getSelectedDistrict() {
        try {
          const saved = localStorage.getItem(DISTRICT_KEY);
          if (saved && DISTRICT_PROFILES[saved]) return saved;
        } catch (_) {}
        return "noakhali";
      }

      function setSelectedDistrict(code) {
        const valid = DISTRICT_PROFILES[code] ? code : "noakhali";
        try {
          localStorage.setItem(DISTRICT_KEY, valid);
        } catch (_) {}
        ["quick-district-select", "settings-district-select"].forEach((id) => {
          const el = document.getElementById(id);
          if (el && el.value !== valid) el.value = valid;
        });
      }

      function saveBackupToIDB(data) {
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
              tx.objectStore(IDB_STORE).put({ id: "latest_panjika_1433", data, savedAt: Date.now() });
            } catch (_) {}
          };
        } catch (_) {}
      }

      function readCachedData() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && parsed.data) return parsed.data;
          }
        } catch (_) {}
        return USER_PANJIKA_JSON;
      }

      function writeCachedData(data) {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify({ data, savedAt: Date.now() }));
        } catch (_) {}
        saveBackupToIDB(data);
      }

      function parseBanglaDateString(raw) {
        if (!raw) return null;
        const s = normalizeText(toEn(String(raw)));
        const isoMatch = s.match(/(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
        if (isoMatch) {
          return new Date(Number(isoMatch[1]), Number(isoMatch[2]) - 1, Number(isoMatch[3]));
        }

        const monthMap = {
          january: 0, "জানুয়ারি": 0, "জানুয়ারি": 0,
          february: 1, "ফেব্রুয়ারি": 1, "ফেব্রুয়ারি": 1,
          march: 2, "মার্চ": 2,
          april: 3, "এপ্রিল": 3,
          may: 4, "মে": 4,
          june: 5, "জুন": 5,
          july: 6, "জুলাই": 6,
          august: 7, "আগস্ট": 7,
          september: 8, "সেপ্টেম্বর": 8,
          october: 9, "অক্টোবর": 9,
          november: 10, "নভেম্বর": 10,
          december: 11, "ডিসেম্বর": 11
        };

        const m = s.match(/(\d{1,2})\s+([a-zA-Z\u0980-\u09FF]+)\s+(\d{4})/);
        if (m) {
          const day = Number(m[1]);
          const mKey = m[2].toLowerCase();
          const year = Number(m[3]);
          if (mKey in monthMap) {
            return new Date(year, monthMap[mKey], day);
          }
        }
        return null;
      }

      function getCalendarRowForDate(data, dateObj) {
        const bnDateStr = formatIsoToBnDateText(toIsoDate(dateObj));
        const calMap = data?.bangla_calendar_1433 || {};
        for (const rows of Object.values(calMap)) {
          if (!Array.isArray(rows)) continue;
          const found = rows.find((r) => normalizeText(r.eng) === bnDateStr);
          if (found) return found;
        }
        return null;
      }

      function getActiveOverrideForDate(data, dateObj) {
        const rule = data?.daily_overrides?.[toIsoDate(dateObj)];
        if (!rule) return null;
        if (rule.cutoff_time_24h && rule.before_cutoff && rule.after_cutoff) {
          const [h, m] = String(rule.cutoff_time_24h).split(":").map(Number);
          if (!Number.isNaN(h) && !Number.isNaN(m)) {
            const nowMins = dateObj.getHours() * 60 + dateObj.getMinutes();
            return nowMins < h * 60 + m ? rule.before_cutoff : rule.after_cutoff;
          }
        }
        return rule;
      }

      function buildAllEventsFromPanjika(data) {
        const items = [];

        (data?.ekadashi_1433 || []).forEach((ek) => {
          const dt = parseBanglaDateString(ek.date);
          if (!dt) return;
          items.push({
            dateObj: dt,
            iso: toIsoDate(dt),
            title: `${ek.name} (${ek.paksha})`,
            subtitle: `${ek.month} • পারণ: ${ek.paran}`,
            badge: "একাদশী ব্রত",
            isEkadashi: true,
            source: "ekadashi_1433",
            description: `${ek.name} (${ek.month}, ${ek.paksha}) — ব্রত তারিখ: ${ek.date}। পারণ: ${ek.paran}।`
          });
        });

        (data?.porbodin_1433 || []).forEach((p) => {
          const dt = parseBanglaDateString(p.date);
          if (!dt) return;
          items.push({
            dateObj: dt,
            iso: toIsoDate(dt),
            title: p.name,
            subtitle: p.details || p.date,
            badge: "পর্বদিন",
            isEkadashi: false,
            source: "porbodin_1433",
            description: `${p.name} (${p.date}) — ${p.details || ""}`
          });
        });

        (data?.purnima_amavasya_1433 || []).forEach((pa) => {
          const pDt = parseBanglaDateString(pa.purnima);
          if (pDt) {
            items.push({
              dateObj: pDt,
              iso: toIsoDate(pDt),
              title: `পূর্ণিমা (${pa.tithi})`,
              subtitle: pa.month,
              badge: "পূর্ণিমা",
              isEkadashi: false,
              source: "purnima_amavasya_1433",
              description: `${pa.month} — পূর্ণিমা: ${pa.purnima}।`
            });
          }
          const aDt = parseBanglaDateString(pa.amavasya);
          if (aDt) {
            items.push({
              dateObj: aDt,
              iso: toIsoDate(aDt),
              title: `অমাবস্যা (${pa.tithi})`,
              subtitle: pa.month,
              badge: "অমাবস্যা",
              isEkadashi: false,
              source: "purnima_amavasya_1433",
              description: `${pa.month} — অমাবস্যা: ${pa.amavasya}।`
            });
          }
        });

        return items;
      }

      function updateNetworkPill() {
        const pill = document.getElementById("network-status-pill");
        const dict = getActiveDictionary();
        if (!pill) return;
        const online = navigator.onLine;
        pill.textContent = online ? dict.onlineBadge : dict.offlineBadge;
        pill.className = online
          ? "bg-emerald-600/90 text-white px-2.5 py-0.5 rounded-full font-semibold"
          : "bg-stone-800/90 text-amber-200 px-2.5 py-0.5 rounded-full font-semibold";
      }

      function applyStaticTranslations() {
        const lang = getCurrentLang();
        const dict = getActiveDictionary();
        document.documentElement.lang = lang;

        const setText = (id, val) => {
          const el = document.getElementById(id);
          if (el && val) el.textContent = val;
        };

        setText("page-title", dict.pageTitle);
        setText("app-main-title", dict.mainTitle);
        setText("app-subtitle", dict.subtitle);
        setText("lbl-quick-lang", dict.quickLang);
        setText("today-badge-text", dict.todayBadge);
        setText("lbl-district-short", dict.districtShort);
        setText("lbl-sunrise", dict.sunrise);
        setText("lbl-sunset", dict.sunset);
        setText("lbl-next-ekadashi", dict.nextEkadashi);
        setText("lbl-upcoming-heading", dict.upcomingHeading);
        setText("manual-refresh-btn", dict.refreshBtn);
        setText("lbl-daily-mantra", dict.dailyMantra);
        setText("lbl-calendar-heading", dict.calendarHeading);
        setText("lbl-pick-month", dict.pickMonth);
        setText("legend-today", dict.legendToday);
        setText("legend-redmark", dict.legendRedmark);
        setText("show-month-parvas", dict.showMonthParvas);
        setText("lbl-filter-month", dict.filterMonth);
        setText("lbl-lunar-heading", dict.lunarHeading);
        setText("lbl-vrat-heading", dict.vratHeading);
        setText("lbl-mantra-guide", dict.mantraGuide);
        setText("lbl-parva-list-heading", dict.parvaListHeading);
        setText("lbl-settings-heading", dict.settingsHeading);
        setText("lbl-lang-box-title", dict.langBoxTitle);
        setText("apply-language-btn", dict.applyLangBtn);

        const weekRow = document.getElementById("weekdays-row");
        if (weekRow && Array.isArray(dict.weekdays)) {
          weekRow.innerHTML = dict.weekdays.map((d) => `<div>${d}</div>`).join("");
        }

        const navSpans = document.querySelectorAll(".nav-btn .nav-label");
        if (Array.isArray(dict.navLabels)) {
          navSpans.forEach((sp, idx) => {
            if (dict.navLabels[idx]) sp.textContent = dict.navLabels[idx];
          });
        }

        updateNetworkPill();
      }

      function updateDistrictTimes() {
        const code = getSelectedDistrict();
        const profile = DISTRICT_PROFILES[code] || DISTRICT_PROFILES.noakhali;
        const lang = getCurrentLang();
        const dispName = lang === "en" ? profile.enName : profile.name;

        const baseRiseMin = 6 * 60 + 32;
        const baseSunsetMin = 17 * 60 + 14;

        const riseEl = document.getElementById("sunrise-time");
        const sunsetEl = document.getElementById("sunset-time");
        const riseLbl = document.getElementById("sunrise-district-label");
        const sunsetLbl = document.getElementById("sunset-district-label");
        const badgeEl = document.getElementById("active-district-badge");
        const vratTagEl = document.getElementById("vrat-district-tag");

        if (riseEl) riseEl.textContent = formatMinutesToAmPm(baseRiseMin + profile.riseOffset);
        if (sunsetEl) sunsetEl.textContent = formatMinutesToAmPm(baseSunsetMin + profile.sunsetOffset);
        if (riseLbl) riseLbl.textContent = dispName;
        if (sunsetLbl) sunsetLbl.textContent = dispName;
        if (badgeEl) badgeEl.textContent = `📍 ${dispName}`;
        if (vratTagEl) vratTagEl.textContent = dispName;
      }

      function renderOverview(data, now = new Date()) {
        const todayEl = document.getElementById("today-date");
        const bnLineEl = document.getElementById("bangla-date-line");
        const noteEl = document.getElementById("today-panjika-note");
        const nextEkEl = document.getElementById("next-ekadashi");
        const nextParanaEl = document.getElementById("next-parana-hint");
        const subtextEl = document.getElementById("mantra-subtext");

        if (todayEl) todayEl.textContent = formatDisplayDate(now);

        const calRow = getCalendarRowForDate(data, now);
        if (bnLineEl) {
          bnLineEl.textContent = calRow?.bangla
            ? `${calRow.bangla} (${calRow.bar}) | বিশুদ্ধ বৈষ্ণবীয় পঞ্জিকা`
            : "১৪৩৩ বঙ্গাব্দ | বিশুদ্ধ বৈষ্ণবীয় পঞ্জিকা";
        }

        const override = getActiveOverrideForDate(data, now);
        if (noteEl) {
          noteEl.textContent = override?.vrat_text || calRow?.note || "বৈষ্ণব নিত্যসেবা ও হরিনাম জপ";
        }

        const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
        const ekList = (data?.ekadashi_1433 || [])
          .map((ek) => ({ ek, dt: parseBanglaDateString(ek.date) }))
          .filter((x) => x.dt && x.dt.getTime() >= startToday)
          .sort((a, b) => a.dt.getTime() - b.dt.getTime());

        const nextEk = ekList[0];
        if (nextEk && nextEkEl) {
          nextEkEl.textContent = `${nextEk.ek.name} (${nextEk.ek.date})`;
        }
        if (nextEk && nextParanaEl) {
          nextParanaEl.textContent = `পারণ: ${nextEk.ek.paran}`;
        }

        if (subtextEl) {
          subtextEl.textContent =
            override?.bani_text ||
            "“ওঁ কেশবায় নমঃ” স্মরণে উর্ধ্বপুণ্ড্র বৈষ্ণব তিলক ধারণ করুন; হরিনাম জপ, তুলসী সেবা ও ভগবৎ প্রসাদে চিত্ত শুদ্ধ রাখুন।";
        }

        const allEvents = buildAllEventsFromPanjika(data)
          .filter((ev) => ev.dateObj.getTime() >= startToday)
          .sort((a, b) => a.dateObj.getTime() - b.dateObj.getTime());

        const listEl = document.getElementById("upcoming-events-list");
        if (listEl) {
          listEl.innerHTML = allEvents.slice(0, 5).map((ev) => `
            <div class="p-3 bg-amber-50 rounded-xl border-l-4 ${ev.isEkadashi ? "border-red-600" : "border-amber-600"} flex justify-between items-center gap-2">
              <div>
                <p class="font-bold text-gray-800 flex items-center gap-1.5">
                  <span class="red-mark-dot"></span>
                  <span>${ev.title} • ${formatDisplayDate(ev.dateObj)}</span>
                </p>
                <p class="text-xs text-gray-500">${ev.subtitle}</p>
              </div>
              <span class="text-xs ${ev.isEkadashi ? "bg-red-700" : "bg-amber-700"} text-white px-2.5 py-1 rounded-full font-semibold shrink-0">${ev.badge}</span>
            </div>
          `).join("");
        }
      }

      function renderParvaDescriptionForDate(dateObj, data, showWholeMonth = false) {
        const boxEl = document.getElementById("parva-description-box");
        const titleEl = document.getElementById("parva-desc-title");
        if (!boxEl || !titleEl) return;

        const year = dateObj.getFullYear();
        const month = dateObj.getMonth();
        const targetIso = toIsoDate(dateObj);
        const allEvents = buildAllEventsFromPanjika(data);

        const monthItems = allEvents
          .filter((ev) => ev.dateObj.getFullYear() === year && ev.dateObj.getMonth() === month)
          .sort((a, b) => a.dateObj.getTime() - b.dateObj.getTime());

        const selectedItems = showWholeMonth
          ? monthItems
          : monthItems.filter((ev) => ev.iso === targetIso);

        titleEl.textContent = showWholeMonth
          ? `📜 ${BN_MONTHS[month]} ${toBn(year)} — পর্ব, ব্রত ও তিথির বর্ণনা`
          : `📜 ${formatDisplayDate(dateObj)} — পর্ব ও তিথির বর্ণনা`;

        const calRow = getCalendarRowForDate(data, dateObj);

        if (selectedItems.length === 0) {
          boxEl.innerHTML = `
            <div class="p-3 rounded-xl bg-amber-50 border border-amber-200">
              <p class="font-semibold text-gray-800">${formatDisplayDate(dateObj)}${calRow?.bangla ? ` (${calRow.bangla})` : ""}</p>
              <p class="text-xs text-gray-600 mt-1">${calRow?.note || "এই তারিখে আলাদা কোনো একাদশী বা বিশেষ পর্ব তালিকাভুক্ত নেই।"}</p>
            </div>
          `;
          return;
        }

        boxEl.innerHTML = selectedItems.map((ev) => `
          <div class="p-3 rounded-xl border bg-red-50/70 border-red-200">
            <div class="flex items-center justify-between gap-2 mb-1">
              <p class="font-bold text-gray-900 flex items-center gap-1.5 text-sm">
                <span class="red-mark-dot"></span>
                <span>${ev.title}</span>
              </p>
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-700 text-white">${ev.badge}</span>
            </div>
            <p class="text-[11px] font-semibold text-red-800 mb-1">${formatDisplayDate(ev.dateObj)} • ${ev.source}</p>
            <p class="text-xs text-gray-700 leading-relaxed">${ev.description}</p>
          </div>
        `).join("");
      }

      function renderCalendar(data, now = new Date(), viewDate = activeCalendarDate, selectedDate = null) {
        const year = viewDate.getFullYear();
        const month = viewDate.getMonth();
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        const isCurrentRealMonth = now.getFullYear() === year && now.getMonth() === month;
        const todayDate = isCurrentRealMonth ? now.getDate() : -1;

        const allEvents = buildAllEventsFromPanjika(data);
        const dayEventsMap = new Map();
        allEvents.forEach((ev) => {
          if (ev.dateObj.getFullYear() === year && ev.dateObj.getMonth() === month) {
            const d = ev.dateObj.getDate();
            if (!dayEventsMap.has(d)) dayEventsMap.set(d, []);
            dayEventsMap.get(d).push(ev);
          }
        });

        const labelEl = document.getElementById("calendar-month-label");
        if (labelEl) labelEl.textContent = `${BN_MONTHS[month]} ${toBn(year)}`;

        const pickerEl = document.getElementById("calendar-month-picker");
        const pickerVal = `${year}-${String(month + 1).padStart(2, "0")}`;
        if (pickerEl && Array.from(pickerEl.options).some((o) => o.value === pickerVal)) {
          pickerEl.value = pickerVal;
        }

        const gridEl = document.getElementById("calendar-days-grid");
        if (!gridEl) return;

        let html = "";
        for (let i = 0; i < firstDay; i++) {
          html += `<div class="p-2"></div>`;
        }

        for (let d = 1; d <= daysInMonth; d++) {
          const isToday = d === todayDate;
          const dayEvs = dayEventsMap.get(d) || [];
          const hasEvent = dayEvs.length > 0;
          const isSelected = selectedDate && selectedDate.getFullYear() === year && selectedDate.getMonth() === month && selectedDate.getDate() === d;

          let cls = "bg-amber-50 text-gray-800 border-amber-200 hover:bg-amber-100";
          if (isToday) {
            cls = "bg-red-700 text-white font-bold shadow border-red-700";
          } else if (hasEvent) {
            cls = "bg-red-50 text-red-900 font-bold border-2 border-red-600 hover:bg-red-100";
          }

          if (isSelected && !isToday) {
            cls += " ring-2 ring-red-800";
          }

          const titleAttr = dayEvs.map((e) => e.title).join(" | ");
          const redBadge = hasEvent
            ? `<span class="absolute top-1 right-1 red-mark-dot"></span>`
            : "";

          html += `
            <button type="button" data-cal-day="${d}" title="${titleAttr}" class="cal-day-btn relative p-2 rounded-lg border ${cls} flex flex-col items-center justify-center min-h-[42px]">
              ${redBadge}
              <span>${toBn(d)}</span>
            </button>
          `;
        }
        gridEl.innerHTML = html;

        gridEl.querySelectorAll(".cal-day-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            const clickedDay = Number(btn.dataset.calDay);
            const clickedDt = new Date(year, month, clickedDay);
            renderCalendar(data, now, viewDate, clickedDt);
            renderParvaDescriptionForDate(clickedDt, data, false);
          });
        });

        renderParvaDescriptionForDate(selectedDate || new Date(year, month, 1), data, !selectedDate);
      }

      function matchesFilter(dateStr, filterVal) {
        if (!filterVal || filterVal === "all") return true;
        const dt = parseBanglaDateString(dateStr);
        if (!dt) return true;
        const ym = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}`;
        return ym === filterVal;
      }

      function renderVratAndPanjika(data) {
        const filterVal = document.getElementById("panjika-month-filter")?.value || "all";

        const lunarEl = document.getElementById("lunar-tithi-list");
        if (lunarEl) {
          const filteredLunar = (data?.purnima_amavasya_1433 || []).filter(
            (item) => matchesFilter(item.purnima, filterVal) || matchesFilter(item.amavasya, filterVal)
          );
          lunarEl.innerHTML = filteredLunar.length > 0
            ? filteredLunar.map((item) => `
                <div class="p-3 rounded-xl border bg-amber-50 border-amber-200">
                  <p class="font-bold text-gray-900 text-xs sm:text-sm">${item.month} — ${item.tithi}</p>
                  <p class="text-xs text-red-800 font-semibold mt-1">অমাবস্যা: ${item.amavasya} • পূর্ণিমা: ${item.purnima}</p>
                </div>
              `).join("")
            : `<p class="text-xs text-gray-500">এই মাসের জন্য আলাদা অমাবস্যা/পূর্ণিমা নির্ঘণ্ট তালিকাভুক্ত নেই।</p>`;
        }

        const vratEl = document.getElementById("vrat-parana-list");
        if (vratEl) {
          const filteredEk = (data?.ekadashi_1433 || []).filter((ek) => matchesFilter(ek.date, filterVal));
          vratEl.innerHTML = filteredEk.length > 0
            ? filteredEk.map((ek) => `
                <div class="p-3 bg-amber-50 rounded-xl border border-amber-200">
                  <p class="font-bold text-gray-900">${ek.name} (${ek.paksha})</p>
                  <p class="text-xs text-gray-700 mt-1"><strong>মাস ও তারিখ:</strong> ${ek.month} • ${ek.date}</p>
                  <p class="text-xs text-red-800 font-semibold mt-0.5"><strong>পারণ:</strong> ${ek.paran}</p>
                </div>
              `).join("")
            : `<p class="text-xs text-gray-500">এই মাসের জন্য আলাদা একাদশী তালিকাভুক্ত নেই।</p>`;
        }

        const mantraBody = document.getElementById("vrat-mantra-body");
        const mantras = data?.dwadosh_tilak_and_mantras;
        if (mantraBody && mantras) {
          mantraBody.innerHTML = `
            <strong>সমর্পণ:</strong> ${mantras.brata_samorpon_mantra || ""}<br>
            <strong>পারণ:</strong> ${mantras.paran_mantra || ""}
          `;
        }

        const parvaEl = document.getElementById("special-parva-list");
        if (parvaEl) {
          const porbodinFiltered = (data?.porbodin_1433 || []).filter((p) => matchesFilter(p.date, filterVal));
          const acharyaList = filterVal === "all" ? (data?.acharya_tithi_1433 || []) : [];

          const combined = [
            ...porbodinFiltered.map((p) => ({ title: p.name, date: p.date, desc: p.details || "", badge: "পর্বদিন" })),
            ...acharyaList.map((a) => ({ title: a.name, date: a.dateInfo || a.date, desc: a.note || "", badge: "আচার্য তিথি" }))
          ];

          parvaEl.innerHTML = combined.length > 0
            ? combined.map((item) => `
                <div class="p-3 rounded-xl border bg-red-50/70 border-red-200">
                  <div class="flex items-center justify-between gap-2">
                    <p class="font-bold text-gray-900 flex items-center gap-1.5 text-xs sm:text-sm">
                      <span class="red-mark-dot"></span>
                      <span>${item.title}</span>
                    </p>
                    <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-700 text-white">${item.badge}</span>
                  </div>
                  <p class="text-[11px] font-semibold text-gray-600 mt-0.5">${item.date}</p>
                  <p class="text-xs text-gray-700 mt-1">${item.desc}</p>
                </div>
              `).join("")
            : `<p class="text-xs text-gray-500">এই মাসের জন্য আলাদা পর্বদিন তালিকাভুক্ত নেই।</p>`;
        }
      }

      function renderAllViews() {
        applyStaticTranslations();
        updateDistrictTimes();
        const now = new Date();
        renderOverview(activeData, now);
        renderCalendar(activeData, now, activeCalendarDate, null);
        renderVratAndPanjika(activeData);
      }

      async function syncFromSources(force = false) {
        if (isSyncingNow) return;
        isSyncingNow = true;

        const statusEl = document.getElementById("auto-sync-status");
        const stampEl = document.getElementById("last-synced-timestamp");

        try {
          let data = readCachedData() || USER_PANJIKA_JSON;
          writeCachedData(data);
          activeData = data;
          renderAllViews();

          let syncedSource = "আপনার JSON / ক্যাশ";
          if (navigator.onLine) {
            for (const src of SOURCES) {
              try {
                const sep = src.includes("?") ? "&" : "?";
                const url = force ? `${src}${sep}_ts=${Date.now()}` : src;
                const res = await fetch(url, { cache: "no-store" });
                if (!res.ok) continue;
                const json = await res.json();
                if (json && typeof json === "object" && (json.ekadashi_1433 || json.meta)) {
                  data = { ...USER_PANJIKA_JSON, ...json };
                  writeCachedData(data);
                  syncedSource = src.startsWith("http") ? "রিমোট JSON" : "panjika-data.json";
                  break;
                }
              } catch (_) {}
            }
          }

          activeData = data;
          renderAllViews();

          const timeStr = new Date().toLocaleTimeString(getCurrentLang() === "en" ? "en-US" : "bn-BD");
          const ver = activeData?.meta?.schema_version || "1433.3.2";

          if (statusEl) {
            statusEl.textContent = isAutoSyncEnabled()
              ? `↻ অটো-আপডেট সক্রিয় (${timeStr})`
              : `⏸ অটো-আপডেট বিরত (${timeStr})`;
          }
          if (stampEl) {
            stampEl.textContent = `পঞ্জিকা সংস্করণ: ${ver} • উৎস: ${syncedSource} • সর্বশেষ সিঙ্ক: ${timeStr}`;
          }
        } finally {
          isSyncingNow = false;
        }
      }

      function configureAutoUpdateTimers() {
        if (remoteSyncTimer) {
          clearInterval(remoteSyncTimer);
          remoteSyncTimer = null;
        }
        if (minuteTickTimer) {
          clearInterval(minuteTickTimer);
          minuteTickTimer = null;
        }

        minuteTickTimer = setInterval(() => {
          renderOverview(activeData, new Date());
        }, 60 * 1000);

        if (isAutoSyncEnabled()) {
          remoteSyncTimer = setInterval(() => {
            if (document.visibilityState === "visible") {
              syncFromSources(true);
            }
          }, 10 * 60 * 1000);
        }
      }

      async function handleLanguageSelection(rawSelection) {
        const customInput = document.getElementById("custom-lang-code");
        let chosen = rawSelection;
        if (rawSelection === "custom") {
          chosen = (customInput?.value || "bn").trim().toLowerCase() || "bn";
        }
        saveCurrentLang(chosen);

        const hSelect = document.getElementById("header-lang-select");
        const sSelect = document.getElementById("settings-lang-select");
        if (hSelect) hSelect.value = Array.from(hSelect.options).some((o) => o.value === chosen) ? chosen : "custom";
        if (sSelect) sSelect.value = Array.from(sSelect.options).some((o) => o.value === chosen) ? chosen : "custom";

        await prepareLanguagePack(chosen);
        renderAllViews();
      }

      document.addEventListener("DOMContentLoaded", async () => {
        setSelectedDistrict(getSelectedDistrict());
        setAutoSyncEnabled(isAutoSyncEnabled());

        const savedLang = getCurrentLang();
        await prepareLanguagePack(savedLang);

        const hSelect = document.getElementById("header-lang-select");
        const sSelect = document.getElementById("settings-lang-select");
        if (hSelect) hSelect.value = Array.from(hSelect.options).some((o) => o.value === savedLang) ? savedLang : "custom";
        if (sSelect) sSelect.value = Array.from(sSelect.options).some((o) => o.value === savedLang) ? savedLang : "custom";

        document.querySelectorAll(".nav-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            const targetId = btn.dataset.nav;
            ["view-overview", "view-calendar", "view-vrat", "view-settings"].forEach((secId) => {
              document.getElementById(secId)?.classList.toggle("hidden", secId !== targetId);
            });
            document.querySelectorAll(".nav-btn").forEach((b) => {
              const active = b.dataset.nav === targetId;
              b.classList.toggle("text-red-700", active);
              b.classList.toggle("font-bold", active);
              b.classList.toggle("text-gray-500", !active);
            });
          });
        });

        hSelect?.addEventListener("change", (e) => handleLanguageSelection(e.target.value));
        sSelect?.addEventListener("change", (e) => {
          if (e.target.value !== "custom") handleLanguageSelection(e.target.value);
        });
        document.getElementById("apply-language-btn")?.addEventListener("click", () => {
          handleLanguageSelection(sSelect?.value || "bn");
        });

        const handleDistrictChange = (code) => {
          setSelectedDistrict(code);
          updateDistrictTimes();
          renderOverview(activeData, new Date());
        };
        document.getElementById("quick-district-select")?.addEventListener("change", (e) => handleDistrictChange(e.target.value));
        document.getElementById("settings-district-select")?.addEventListener("change", (e) => handleDistrictChange(e.target.value));

        document.getElementById("prev-month-btn")?.addEventListener("click", () => {
          activeCalendarDate = new Date(activeCalendarDate.getFullYear(), activeCalendarDate.getMonth() - 1, 1);
          renderCalendar(activeData, new Date(), activeCalendarDate, null);
        });
        document.getElementById("next-month-btn")?.addEventListener("click", () => {
          activeCalendarDate = new Date(activeCalendarDate.getFullYear(), activeCalendarDate.getMonth() + 1, 1);
          renderCalendar(activeData, new Date(), activeCalendarDate, null);
        });
        document.getElementById("calendar-month-picker")?.addEventListener("change", (e) => {
          const [yStr, mStr] = String(e.target.value || "").split("-");
          const y = Number(yStr);
          const m = Number(mStr) - 1;
          if (!isNaN(y) && !isNaN(m)) {
            activeCalendarDate = new Date(y, m, 1);
            renderCalendar(activeData, new Date(), activeCalendarDate, null);
          }
        });

        document.getElementById("panjika-month-filter")?.addEventListener("change", () => renderVratAndPanjika(activeData));
        document.getElementById("show-month-parvas-btn")?.addEventListener("click", () => {
          renderCalendar(activeData, new Date(), activeCalendarDate, null);
        });

        document.getElementById("toggle-auto-update")?.addEventListener("change", (e) => {
          setAutoSyncEnabled(e.target.checked);
          syncFromSources(true);
        });

        document.getElementById("manual-refresh-btn")?.addEventListener("click", () => syncFromSources(true));
        document.getElementById("force-sync-now-btn")?.addEventListener("click", () => syncFromSources(true));
        document.getElementById("reset-cache-btn")?.addEventListener("click", () => {
          localStorage.removeItem(STORAGE_KEY);
          syncFromSources(true);
        });

        await syncFromSources(false);
        configureAutoUpdateTimers();

        document.addEventListener("visibilitychange", () => {
          if (document.visibilityState === "visible" && isAutoSyncEnabled()) {
            syncFromSources(true);
          }
        });
        window.addEventListener("online", () => {
          updateNetworkPill();
          if (isAutoSyncEnabled()) syncFromSources(true);
        });
        window.addEventListener("offline", () => {
          updateNetworkPill();
          renderAllViews();
        });
      });
    })();
  </script>

</body>
</html>
