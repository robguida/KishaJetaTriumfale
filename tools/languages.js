'use strict';
// The one place that reads the language list (tools/strings/languages.json).
// Used by tools/build-site.js and by both checks, so nothing else hard-codes a language,
// a folder name or a count.
//
// To add a language: add one strings file in tools/strings/ (copy en.json and translate it),
// add one entry to "versions" in languages.json, then run node tools/build-site.js.
//
// Fields of a "versions" entry:
//   code     required  BCP 47 tag, used for lang="" and hreflang="" (e.g. "sq", "sq-x-geg", "en")
//   dir      required  folder under site/. The FIRST entry must be "" (the default version at the
//                      site root); every other entry needs its own folder name (a-z, 0-9, "-").
//   full     required  the language's name written in that language; shown in the dropdown
//   strings  required  the strings file in tools/strings/
//   textDir  optional  "rtl" for right-to-left languages (adds dir="rtl"); default "ltr".
//                      (Named textDir because "dir" is already the folder.)
//   nativeReviewed  optional  false = this translation has NOT been checked by a native speaker yet.
//                      Every page of that version then shows a small notice near the top
//                      (strings "review.notice" + "review.link", the link going to the same page
//                      in the default version). Those two keys are required only in the strings
//                      files of unreviewed versions. Default true. The first (default) version
//                      cannot be unreviewed: it is the original the notice points to.
//   published  optional  false = this version is NOT built or shown: no pages, no dropdown link, no
//                      hreflang alternate, no notice; its strings file is not even read. A folder it
//                      left in site/ is removed by the build ONLY if it holds nothing but generated
//                      pages; otherwise it is left in place, reported, and the build exits 1. Default true (a
//                      missing field means published). The first (default) version cannot be
//                      unpublished. Set it to true (or remove it) and rebuild to bring it back.
// The order of "versions" is the order of the dropdown.
// load() returns "versions" = the PUBLISHED versions only (everything else uses this) and
// "allVersions" = every entry (used only by the build, to remove folders of unpublished versions).
const fs = require('fs');
const path = require('path');

const STR = path.join(__dirname, 'strings');
const CONFIG_FILE = path.join(STR, 'languages.json');
const rel = p => path.relative(path.resolve(__dirname, '..'), p).replace(/\\/g, '/');

// Primary language subtag: "sq-x-geg" -> "sq". Used to tell "same language as the default
// version" (Albanian pages) from "another language" (English and any later additions).
const baseLang = code => String(code).split('-')[0].toLowerCase();

function load() {
  const problems = [];
  let config;
  try { config = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8')); }
  catch (e) { return { problems: [`${rel(CONFIG_FILE)}: cannot read or parse (${e.message})`] }; }

  const versions = Array.isArray(config.versions) ? config.versions : [];
  if (!versions.length) problems.push(`${rel(CONFIG_FILE)}: "versions" must be a non-empty list`);
  const codes = new Set(), dirs = new Set();
  versions.forEach((v, i) => {
    const where = `${rel(CONFIG_FILE)} versions[${i}]${v && v.code ? ' (' + v.code + ')' : ''}`;
    if (!v || typeof v !== 'object') { problems.push(`${where}: not an object`); return; }
    if (typeof v.code !== 'string' || !/^[A-Za-z]{2,3}(-[A-Za-z0-9]{1,8})*$/.test(v.code)) problems.push(`${where}: "code" missing or not a language tag`);
    else if (codes.has(v.code.toLowerCase())) problems.push(`${where}: code "${v.code}" used twice`);
    else codes.add(v.code.toLowerCase());
    if (typeof v.dir !== 'string') problems.push(`${where}: "dir" missing (use "" for the default version)`);
    else if (i === 0 && v.dir !== '') problems.push(`${where}: the first version is the default and must have "dir": ""`);
    else if (i > 0 && !/^[a-z0-9][a-z0-9-]*$/.test(v.dir)) problems.push(`${where}: "dir" must be a folder name (a-z, 0-9, "-")`);
    else if (v.dir === 'assets') problems.push(`${where}: "dir" cannot be "assets"`);
    else if (dirs.has(v.dir)) problems.push(`${where}: dir "${v.dir}" used twice`);
    else dirs.add(v.dir);
    if (typeof v.full !== 'string' || !v.full.trim()) problems.push(`${where}: "full" (the language's own name) missing`);
    if (v.published !== undefined && typeof v.published !== 'boolean') problems.push(`${where}: "published" must be true or false`);
    else if (i === 0 && v.published === false) problems.push(`${where}: the first (default) version cannot be unpublished`);
    if (typeof v.strings !== 'string' || !/^[\w.-]+\.json$/.test(v.strings)) problems.push(`${where}: "strings" must be a .json file name`);
    else if (v.published !== false && !fs.existsSync(path.join(STR, v.strings))) problems.push(`${where}: strings file tools/strings/${v.strings} not found`);
    if (v.textDir !== undefined && v.textDir !== 'ltr' && v.textDir !== 'rtl') problems.push(`${where}: "textDir" must be "ltr" or "rtl"`);
    if (v.nativeReviewed !== undefined && typeof v.nativeReviewed !== 'boolean') problems.push(`${where}: "nativeReviewed" must be true or false`);
    else if (i === 0 && v.nativeReviewed === false) problems.push(`${where}: the first (default) version is the original and cannot have "nativeReviewed": false`);
  });

  const published = versions.filter(v => v && v.published !== false);
  const strings = {};
  if (!problems.length) {
    for (const v of published) {
      const file = path.join(STR, v.strings);
      try { strings[v.code] = JSON.parse(fs.readFileSync(file, 'utf8')); }
      catch (e) { problems.push(`${rel(file)}: cannot read or parse (${e.message})`); }
    }
  }
  return {
    problems,
    versions: published,
    allVersions: versions,
    defaultVersion: versions[0],
    showConceptRibbon: config.showConceptRibbon !== false,
    showHistory: config.showHistory !== false,
    strings,
    isRtl: v => v.textDir === 'rtl',
    isReviewed: v => v.nativeReviewed !== false,
  };
}

// Load, or print every problem and exit 1.
function loadOrExit(who) {
  const L = load();
  if (L.problems.length) {
    console.error(`${who}: language setup has ${L.problems.length} problem(s):`);
    for (const p of L.problems) console.error('  ' + p);
    process.exit(1);
  }
  return L;
}

module.exports = { load, loadOrExit, baseLang, STR };
