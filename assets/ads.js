/* AdSense loader.
 *
 * The publisher id lives here and nowhere else, so changing it is a one line
 * edit. It is the same publisher number as the Pocket Patterns AdMob account:
 * AdMob and AdSense share the publisher number on one Google payments account.
 *
 * BEFORE THIS EARNS ANYTHING, three things have to be true, and none of them
 * can be done from this repository:
 *
 *   1. The site is approved in AdSense. Approval needs original, useful content
 *      and an identity check.
 *   2. Auto ads are switched on for lunatiksinc.com in the AdSense console.
 *      No ad slots are declared in the markup, so Google decides placement.
 *   3. A Google certified consent management platform is enabled. Since
 *      16 January 2024 one is required to serve personalised ads to visitors in
 *      the UK, the EEA and, since 31 July 2024, Switzerland. Google's own
 *      Privacy and messaging tool in the AdSense console is certified and free.
 *      Without it, UK and EEA traffic gets non-personalised or limited ads.
 *      The site advertises to the United Kingdom, so this is not optional.
 *
 * The consent gate is Google's, delivered by this same script once the message
 * is published in the console. That is the supported route, so this file does
 * not hand roll a cookie banner.
 */
(function () {
  "use strict";
  var CLIENT = "ca-pub-2621952217284582";

  if (CLIENT.indexOf("ca-pub-") !== 0) { return; }
  if (document.querySelector('script[src*="adsbygoogle"]')) { return; }

  var s = document.createElement("script");
  s.async = true;
  s.crossOrigin = "anonymous";
  s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + CLIENT;
  document.head.appendChild(s);
}());
