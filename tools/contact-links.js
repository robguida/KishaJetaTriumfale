'use strict';
// The church's map and contact links (KJT-SI-004 edit 9). The ONE place these live: the build
// (tools/build-site.js) writes them into the pages and both checks compare the pages against them.
// The text people read (address, "069 573 1274", the email) is in the strings files (loc.*).
//
// MAP_EMBED: Google's own "Share > Embed a map" link for Rruga Musa Demi 1, Saranda (taken from
//   maps.google.com on 2026-11-12). No API key, no account. To change the map: in Google Maps, open
//   the place, Share > Embed a map > Copy HTML, and paste only the src="..." value here. Then rebuild
//   and run both checks. The page loads it only after the visitor presses "Show map" (click-to-load).
// MAP_OPEN: plain link that opens the same address in Google Maps. Used twice per page: the red
//   "Open in Google Maps" button in #adresa (text map.open_link) and the English Club address in #ngjarjet.
// TEL / MAILTO: tap-to-call and email links. The phone is shown as "069 573 1274"; the link uses the
//   international form (+355, the leading 0 dropped) so it works from any phone.
// Plain URLs here; the build escapes "&" for HTML.
module.exports = {
  MAP_EMBED: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3061.8707531254977!2d20.003220199999998!3d39.8771329!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x135b14ff48bfa12b%3A0x51738ffcadfd26fc!2sRruga%20Musa%20Demi%201%2C%20Saranda%2C%20Albania!5e0!3m2!1sen!2s!4v1794492834962!5m2!1sen!2s',
  MAP_OPEN: 'https://www.google.com/maps/search/?api=1&query=Rruga%20Musa%20Demi%201%2C%20Sarand%C3%AB%2C%20Albania',
  TEL: 'tel:+355695731274',
  MAILTO: 'mailto:kishasarande@gmail.com',
};
