// A small transparent light field over the river. The photo, shoreline and
// trees never move. The wave normal determines whether we see a glint or shade.
export function riverCurrent(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  let image = ctx.createImageData(canvas.width, canvas.height);

  // Precompute a tile of crossing wave slopes. Smaller wavelengths travel at
  // different speeds, so highlights form and break up as the water flows.
  const period = 512;
  const mask = period - 1;
  const sin = Float32Array.from({ length: period }, (_, i) => Math.sin(i * 2 * Math.PI / period));
  const surface = new Float32Array(period * period);
  for (let y = 0; y < period; y++) {
    for (let x = 0; x < period; x++) {
      surface[y * period + x] = .32 * sin[(8*x + 23*y) & mask] + .22 * sin[(23*x - 51*y) & mask]
        + .19 * sin[(37*x + 44*y) & mask] + .17 * sin[(11*x - 69*y) & mask] + .10 * sin[(49*x + 81*y) & mask];
    }
  }

  return (seconds: number, night: number, amber: number) => {
    const { width, height } = canvas;
    if (image.width !== width || image.height !== height) image = ctx.createImageData(width, height);
    const pixels = image.data;
    const green = 247 - amber * 49, blue = 234 - amber * 102;
    const light = 1 - night * .72;
    let i = 0;
    for (let y = 0; y < height; y++) {
      const depth = y / height;
      // Perspective compresses both the waves and their apparent speed at the bank.
      const z = 1 / (1 + depth * 1.4);
      const distance = 740 * (1 - z);
      const a = distance - seconds * 7;
      const b = distance * 1.42 + seconds * 4;
      const rowA = (Math.floor(a) & mask) * period, rowB = (Math.floor(b) & mask) * period;
      const nextA = (rowA + period) & (surface.length - 1), nextB = (rowB + period) & (surface.length - 1);
      const fa = a - Math.floor(a), fb = b - Math.floor(b);
      const drift = seconds * 24 + distance * .3;
      const volume = light * (100 + 82 * depth) * Math.min(1, depth * 9);
      const scale = z * 480 / width;
      for (let x = 0; x < width; x++) {
        const u = (x - width / 2) * scale;
        const xa = (u * 1.8 - drift) & mask, xb = (u * 2.8 - seconds * 12) & mask;
        const slope = surface[rowA + xa] * (1 - fa) + surface[nextA + xa] * fa
          + .65 * (surface[rowB + xb] * (1 - fb) + surface[nextB + xb] * fb);
        const sky = slope > 0;
        pixels[i++] = sky ? 255 : 9;
        pixels[i++] = sky ? green : 27;
        pixels[i++] = sky ? blue : 37;
        pixels[i++] = volume * slope * slope * (sky ? 1 : .68);
      }
    }
    ctx.putImageData(image, 0, 0);
  };
}
