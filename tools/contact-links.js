'use strict';
// The church's map and contact links (KJT-SI-004 edit 9). The ONE place these live: the build
// (tools/build-site.js) writes them into the pages and both checks compare the pages against them.
// The text people read (address, "069 573 1274", the email) is in the strings files (loc.*).
//
// MAP_EMBED and MAP_OPEN both point at a dropped pin at the exact coordinates given by the site owner,
//   39.877381, 20.003572. Neither searches for the street address: Google's guess for that address was
//   about 41 m off.
// MAP_EMBED: Google's own "Share > Embed a map" link for that pin (taken 2027-01-01). No API key, no
//   account. The page loads it only after the visitor presses "Show map" (click-to-load).
// MAP_OPEN: plain link that opens the same pin in Google Maps. Used three times per page: the red
//   "Open in Google Maps" button in #adresa (text map.open_link) and the address in both #ngjarjet tiles
//   (Prayer Group, English Club).
// To change the spot: in Google Maps drop a pin on it, Share > Embed a map > Copy HTML, and paste only
//   the src="..." value into MAP_EMBED. Put the same coordinates in MAP_OPEN and in MAP_LAT / MAP_LNG in
//   tools/checks/linkcheck.js. Copy the digits exactly as they appear in the embed (latitude after !3d,
//   longitude after !2d). Then rebuild and run both checks.
// TEL / MAILTO: tap-to-call and email links. The phone is shown as "069 573 1274"; the link uses the
//   international form (+355, the leading 0 dropped) so it works from any phone.
// Plain URLs here; the build escapes "&" for HTML.
module.exports = {
  MAP_EMBED: 'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3061.8596763449!2d20.003572!3d39.877381!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMznCsDUyJzM4LjYiTiAyMMKwMDAnMTIuOSJF!5e0!3m2!1sen!2s!4v1798810100213!5m2!1sen!2s',
  MAP_OPEN: 'https://www.google.com/maps/search/?api=1&query=39.877381%2C20.003572',
  TEL: 'tel:+355695731274',
  MAILTO: 'mailto:kishasarande@gmail.com',
};
