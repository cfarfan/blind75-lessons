/* Course: Blind 75. Files in this folder:
 *   course.js          this file: settings for the engine
 *   ui.js              tab title, sidebar subtitle and landing page copy, per language
 *   roadmap.js         the 13 pattern steps, their intros and the LeetCode links (original text)
 *   lessons/stepNN.js  the lessons for step NN: one problem each, with its animated solution and code (English, the source)
 *   i18n/<lang>/       translations: roadmap.js and stepNN.js
 */
window.COURSE = {
  id: 'blind75',
  stepFiles: 13,                                  // lessons/step00.js .. step12.js
  translations: [],                               // folders in i18n/; other languages fall back to English text
  // landing page
  badge: 'B75',                                   // the word on the block in the hero picture
  art: [['list', 'art.input'], ['bulb', 'art.pattern'], ['code', 'art.code'], ['check', 'art.answer']], // [icon, label key]
  stepIcons: ['table', 'split', 'filter', 'search', 'queue', 'layers', 'network', 'key', 'route', 'clock', 'chip', 'steps', 'memory'],
};
