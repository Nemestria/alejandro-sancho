/** Brand colours read from the CSS custom properties, so the 3D never hard-codes a hex. */
export function token(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}
