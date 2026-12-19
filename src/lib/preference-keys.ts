/** Storage keys for visitor preferences (shared by the startup script and the React hooks). */
export const KEYS = { calm: "ng-calm", lang: "ng-lang" } as const;
export type Lang = "en" | "bn";

/** Runs before first paint so saved choices apply with no flash. */
export const preferenceScript = `
(function () {
  var d = document.documentElement;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  var calm = get('${KEYS.calm}');
  if (calm === null) calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches ? 'true' : 'false';
  d.setAttribute('data-calm', calm);
  var lang = get('${KEYS.lang}') === 'bn' ? 'bn' : 'en';
  d.setAttribute('data-lang', lang);
  d.setAttribute('lang', lang);
})();
`;
