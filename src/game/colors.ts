export function hsl(h: number, s: number, l: number, a = 1): string {
  const hue = ((h % 360) + 360) % 360;
  if (a < 1) {
    return `hsla(${hue.toFixed(1)}, ${s}%, ${l}%, ${a})`;
  }
  return `hsl(${hue.toFixed(1)}, ${s}%, ${l}%)`;
}

export function slabHue(index: number): number {
  return (index * 17 + 198) % 360;
}

export type SkyPalette = readonly [string, string, string];

export function skyColors(height: number): SkyPalette {
  if (height < 8) return ['#FFD4A8', '#8EC5E8', '#4E88C7'];
  if (height < 16) return ['#7FDBFF', '#4A9BE0', '#2E6AA8'];
  if (height < 24) return ['#FFB347', '#FF6B6B', '#C44569'];
  if (height < 32) return ['#3D2C8D', '#7A4BDB', '#1B1238'];
  if (height < 42) return ['#0B1026', '#1B3B6F', '#5B8CFF'];
  return ['#041016', '#06382E', '#00C2A8'];
}

export function faceColors(hue: number): { top: string; right: string; left: string } {
  return {
    top: hsl(hue, 74, 64),
    right: hsl(hue, 70, 48),
    left: hsl(hue, 68, 36),
  };
}
