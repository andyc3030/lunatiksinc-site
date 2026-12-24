/* Lunatiks first-party measurement.
 *
 * WHY IT IS BUILT THIS WAY, NOT WITH GOOGLE ANALYTICS
 *
 * PECR Schedule A1, inserted by the Data (Use and Access) Act 2025 and in force
 * from 5 February 2026, exempts storage and access for statistical purposes
 * from the consent requirement, on condition that the visitor is told and given
 * a simple way to object. The exemption is lost if the same data feeds an
 * advertising targeting model, or if raw data goes to a third party for that
 * third party's own purposes.
 *
 * This site carries AdSense. Google Analytics would therefore not qualify: the
 * data would reach Google as a controller for its own purposes, and the site
 * would need a consent gate for measurement on top of the advertising one. So
 * measurement here is first-party and deliberately boring.
 *
 * WHAT IT DOES NOT DO
 *
 *   No cookies. No localStorage or sessionStorage, except the one opt-out flag
 *   below, which exists only to honour an objection and is strictly necessary
 *   for that. No fingerprinting, no device or visitor id, no cross-page or
 *   cross-session identifier, no third-party request, no full referrer URL.
 *
 * WHAT IT SENDS, per event, and nothing else: the page path, the event name,
 * the referrer's host only, and a coarse viewport bucket. Counting happens at
 * the endpoint. The endpoint must not log IP addresses.
 *
 * HOW TO TURN IT ON: set ENDPOINT to a URL on a domain you control. While it is
 * empty this file does nothing at all, which is the shipped state.
 *
 * OBJECTING: a visitor appends ?no-analytics to any page once. Nothing is sent
 * from then on, on any page, until they clear site data.
 */
(function () {
  "use strict";

  var ENDPOINT = "";          // e.g. "https://m.lunatiksinc.com/e" once one exists
  var OPT_OUT_KEY = "lk-no-analytics";

  function stored(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function store(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* private mode */ }
  }

  // An objection, however it was made, wins.
  if (/[?&]no-analytics\b/.test(window.location.search)) { store(OPT_OUT_KEY, "1"); }

  function objected() {
    if (stored(OPT_OUT_KEY) === "1") { return true; }
    if (window.navigator && window.navigator.globalPrivacyControl === true) { return true; }
    var dnt = window.navigator && (navigator.doNotTrack || window.doNotTrack);
    return dnt === "1" || dnt === "yes";
  }

  function viewportBucket() {
    var w = window.innerWidth || 0;
    if (w < 600) { return "s"; }
    if (w < 1024) { return "m"; }
    return "l";
  }

  function referrerHost() {
    try {
      if (!document.referrer) { return ""; }
      var h = new URL(document.referrer).host;
      return h === window.location.host ? "" : h;   // internal navigation is not a referrer
    } catch (e) { return ""; }
  }

  function send(event) {
    if (!ENDPOINT || objected()) { return; }
    var payload = {
      p: window.location.pathname,
      e: event,
      r: referrerHost(),
      v: viewportBucket()
    };
    try {
      // text/plain, not application/json, on purpose. application/json is not a
      // CORS-safelisted content type, so the browser sends an OPTIONS preflight
      // first, and a Google Apps Script web app does not answer OPTIONS. The
      // beacon would fail silently. text/plain keeps it a simple request; the
      // endpoint reads the raw body and parses it as JSON itself.
      var body = new Blob([JSON.stringify(payload)], { type: "text/plain;charset=UTF-8" });
      if (navigator.sendBeacon && navigator.sendBeacon(ENDPOINT, body)) { return; }
      fetch(ENDPOINT, { method: "POST", body: JSON.stringify(payload),
                        headers: { "Content-Type": "text/plain;charset=UTF-8" },
                        keepalive: true, mode: "no-cors" });
    } catch (e) { /* measurement never breaks a page */ }
  }

  window.LunatiksMeasure = { send: send, objected: objected, configured: !!ENDPOINT };

  if (ENDPOINT && !objected()) { send("page_view"); }
}());
