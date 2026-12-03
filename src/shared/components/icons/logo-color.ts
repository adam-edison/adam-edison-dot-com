// Returns the brand color, or white when the brand color is too dark for the page background.
// The formulas and the 3:1 minimum come from the WCAG contrast rules.
const minimumContrast = 3;
const backgroundLuminance = luminance('030712');

function channel(hex: string, start: number): number {
  const value = parseInt(hex.slice(start, start + 2), 16) / 255;
  if (value <= 0.04045) {
    return value / 12.92;
  }
  return ((value + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string): number {
  return 0.2126 * channel(hex, 0) + 0.7152 * channel(hex, 2) + 0.0722 * channel(hex, 4);
}

export function logoColor(hex: string): string {
  const contrast = (luminance(hex) + 0.05) / (backgroundLuminance + 0.05);
  if (contrast < minimumContrast) {
    return '#FFFFFF';
  }
  return `#${hex}`;
}
