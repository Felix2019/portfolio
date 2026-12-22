import { ref } from "vue";

// Cookie consent for Google Analytics.
// Analytics is only loaded after the visitor accepted it in the cookie banner.
const STORAGE_KEY = "cookie-consent";
// Google Analytics measurement ID (see firebase_config.js)
const MEASUREMENT_ID = "G-LPE49HN0C7";

const readConsent = () => {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return typeof stored?.analytics === "boolean" ? stored.analytics : null;
  } catch {
    return null;
  }
};

// null = not decided yet, true = accepted, false = declined
const analyticsConsent = ref(readConsent());
// banner is shown until the visitor decided, or when reopened via "Cookie settings"
const showBanner = ref(analyticsConsent.value === null);

let analyticsLoaded = false;

const loadAnalytics = async () => {
  if (analyticsLoaded) return;
  analyticsLoaded = true;
  const [{ getAnalytics }, { app }] = await Promise.all([
    import("firebase/analytics"),
    import("../firebase_config"),
  ]);
  getAnalytics(app);
};

// removes the cookies Google Analytics sets (_ga, _ga_<id>, ...)
const deleteAnalyticsCookies = () => {
  const domains = ["", location.hostname, `.${location.hostname.replace(/^www\./, "")}`];
  document.cookie
    .split(";")
    .map((cookie) => cookie.split("=")[0].trim())
    .filter((name) => name.startsWith("_ga") || name.startsWith("_gid"))
    .forEach((name) =>
      domains.forEach((domain) => {
        document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
      })
    );
};

const setConsent = (accepted) => {
  const wasAccepted = analyticsConsent.value === true;
  analyticsConsent.value = accepted;
  showBanner.value = false;
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ analytics: accepted, date: new Date().toISOString() })
  );

  if (accepted) {
    loadAnalytics();
  } else if (wasAccepted) {
    // revoking: stop gtag from writing cookies again (it does on page hide),
    // remove the cookies and reload so the analytics script is gone
    window[`ga-disable-${MEASUREMENT_ID}`] = true;
    deleteAnalyticsCookies();
    location.reload();
  }
};

const initConsent = () => {
  if (analyticsConsent.value === true) loadAnalytics();
  // clean up cookies left over from an earlier, revoked consent
  else deleteAnalyticsCookies();
};

const openCookieSettings = () => {
  showBanner.value = true;
};

export { analyticsConsent, showBanner, setConsent, initConsent, openCookieSettings };
