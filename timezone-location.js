const LOCATION_PROFILES = {
  BD: {
    countryBn: "বাংলাদেশ",
    cityBn: "ঢাকা / চট্টগ্রাম",
    timeZone: "Asia/Dhaka",
    locale: "bn-BD"
  },
  IN: {
    countryBn: "ভারত",
    cityBn: "কলকাতা / হায়দরাবাদ",
    timeZone: "Asia/Kolkata",
    locale: "bn-IN"
  },
  US_EST: {
    countryBn: "যুক্তরাষ্ট্র",
    cityBn: "নিউ ইয়র্ক (EST)",
    timeZone: "America/New_York",
    locale: "en-US"
  },
  UK: {
    countryBn: "যুক্তরাজ্য",
    cityBn: "লন্ডন",
    timeZone: "Europe/London",
    locale: "en-GB"
  }
};

export function getSavedLocationKey() {
  return localStorage.getItem("panjika_location_key") || "BD";
}

export function setSavedLocationKey(key) {
  if (LOCATION_PROFILES[key]) {
    localStorage.setItem("panjika_location_key", key);
    return LOCATION_PROFILES[key];
  }
  return LOCATION_PROFILES.BD;
}

export function getLocalDateTimeInfo(date = new Date(), locationKey = getSavedLocationKey()) {
  const profile = LOCATION_PROFILES[locationKey] || LOCATION_PROFILES.BD;

  const formattedTime = new Intl.DateTimeFormat(profile.locale, {
    timeZone: profile.timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  }).format(date);

  const formattedDate = new Intl.DateTimeFormat(profile.locale, {
    timeZone: profile.timeZone,
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(date);

  // YYYY-MM-DD (নির্বাচিত টাইমজোন অনুযায়ী)
  const isoDateInZone = new Intl.DateTimeFormat("en-CA", {
    timeZone: profile.timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(date);

  return {
    key: locationKey,
    ...profile,
    formattedDate,
    formattedTime,
    isoDateInZone
  };
}
