/**
 * SVG filters inside `backdrop-filter` only work in Chromium. Other engines
 * drop the whole declaration, so refraction is opted into explicitly.
 * `navigator.userAgentData` exists only in Chromium-based browsers.
 */
export function supportsRefraction(): boolean {
  return typeof navigator !== 'undefined' && 'userAgentData' in navigator
}
