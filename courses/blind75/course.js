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
  color: '#7cc8ff',                               // the course's color: course home stripe, sidebar mark, its card on the hub
  stepIcons: ['table', 'split', 'filter', 'search', 'queue', 'layers', 'network', 'key', 'route', 'clock', 'chip', 'steps', 'memory'],
};
