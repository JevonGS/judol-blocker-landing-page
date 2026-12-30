const CHROME_STORE_URL =
  "https://chromewebstore.google.com/detail/judol-blocker/hndapoihgiiomcpienpeeedecbmoefac";
const FIREFOX_ADDON_URL =
  "https://addons.mozilla.org/en-US/firefox/addon/judol-blocker-firefox/";

/**
 * Returns the appropriate extension store URL based on the user's browser.
 */
export function getExtensionStoreUrl() {
  if (typeof navigator !== "undefined") {
    const ua = navigator.userAgent;
    if (/Firefox\//i.test(ua) && !/Seamonkey\//i.test(ua)) {
      return FIREFOX_ADDON_URL;
    }
  }
  return CHROME_STORE_URL;
}
