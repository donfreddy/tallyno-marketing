/**
 * Everything that changes at launch lives here.
 *
 * Placeholders to replace before going live:
 * - `stores.ios.url`: the App Store id once the app is published.
 * - `support.whatsapp`: the support number, once there is one.
 * - `public/.well-known/assetlinks.json`: holds the upload key only (release
 *   builds for testers). A debug build (`flutter run`) opens invite links in
 *   the browser. At the first Play Console upload, add the Play app signing
 *   key (App integrity, App signing), or store installs open invite links in
 *   the browser.
 */
export const site = {
  name: "Tallyno",
  url: "https://tallyno.com",
  // tallyno-web (private recap pages at /s/:token) lives on its own host.
  appUrl: "https://app.tallyno.com",
  email: "contact@tallyno.com",
  studio: { name: "Lehmora Labs", url: "https://lehmora.com" },
} as const;

/** Tallyno's social accounts: the handle is "tallyno" on every network. */
export const social = [
  { name: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/company/tallyno" },
  { name: "TikTok", icon: "tiktok", url: "https://www.tiktok.com/@tallyno" },
  { name: "Facebook", icon: "facebook", url: "https://www.facebook.com/tallyno" },
] as const;

/**
 * One state per store. A closed store is never linked: the site says what
 * really happens instead. When Google Play opens, set `android.open` to true;
 * `/telecharger/` then sends Android phones straight to it again.
 */
export const stores = {
  android: {
    open: false,
    // Package id from tallyno-mobile/android/app/build.gradle.kts.
    url: "https://play.google.com/store/apps/details?id=com.lehmora.tallyno",
  },
  ios: {
    open: false,
    // Placeholder: replace idXXXXXXXXXX with the App Store id.
    url: "https://apps.apple.com/cm/app/tallyno/idXXXXXXXXXX",
  },
  /**
   * While Google Play is closed: the Android app (APK) on Google Drive, the
   * same link as APP_STORE_URL_ANDROID on the API. For each new version,
   * replace the file in Drive with "Manage versions" so this link stays.
   */
  androidApk:
    "https://drive.google.com/file/d/13aQhDkKmRJJ0R-8DM4q0fPEE2m6khs42/view?usp=sharing",
  /**
   * Size of that file in MB, rounded up, said on the download page: most
   * visitors are on mobile data. Update it with each file put in Drive.
   */
  androidApkSizeMb: 72,
} as const;

/**
 * WhatsApp support number, digits only with the country code
 * ("2376XXXXXXXX"). Empty: every "write to us on WhatsApp" becomes an email
 * to `site.email`.
 */
export const support = {
  whatsapp: "",
} as const;

/** True once a support number is set: contacts then go by WhatsApp. */
export const contactByWhatsApp = support.whatsapp !== "";

/** A message to the team, prefilled: WhatsApp when a number is set. */
export function contactUrl(message: string, subject: string): string {
  if (support.whatsapp) {
    return `https://wa.me/${support.whatsapp}?text=${encodeURIComponent(message)}`;
  }
  const query = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  return `mailto:${site.email}?${query}`;
}

/** Where the Android button goes: Google Play once open, the file until then. */
export function androidDownloadFor(store: {
  android: { open: boolean; url: string };
  androidApk: string;
}): string {
  return store.android.open ? store.android.url : store.androidApk;
}

/** Where the Android button goes on the download page itself. */
export const androidDownload = androidDownloadFor(stores);

/**
 * Mirrors tallyno-api/src/config/pricing.config.ts and tallyno-api/PRICING.md.
 *
 * - `freeOrganizedTontines`: FREE_MAX_TONTINE_OR_COLLECT, tontines one person
 *   runs at the same time on the free plan. Being a member is unlimited.
 * - `pass.floor` / `pass.cap`: PASS_FLOOR / PASS_CAP, the Tontine Pass price
 *   range for one cycle. The site never shows how the price is computed, only
 *   amounts.
 * - `pass.examples`: whole-cycle prices copied from the table in PRICING.md
 *   (one round per member, one contribution a month). Recompute them there if
 *   any PASS_* value changes.
 * - `trialDays`: TRIAL_DAYS, the Pass is free on a tontine's first cycle for
 *   this many days from its first round.
 * - `foundersOffer`: groups that join during the beta get their whole first
 *   cycle. Turn it off when the beta ends.
 */
export const pricing = {
  currency: "FCFA",
  freeOrganizedTontines: 2,
  pass: {
    floor: 2000,
    cap: 50000,
    examples: [
      { members: 10, contribution: 10000, price: 2000 },
      { members: 12, contribution: 25000, price: 3500 },
      { members: 20, contribution: 50000, price: 19000 },
    ],
  },
  trialDays: 90,
  foundersOffer: true,
} as const;
