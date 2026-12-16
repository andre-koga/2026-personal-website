// Flood only the four-connected region, including transparent pixels.
export function flood(data, width, start, paint) {
  const target = data[start];
  if (target === paint) return;
  const pending = [start];
  data[start] = paint;
  const visit = (i) => {
    if (data[i] === target) {
      data[i] = paint;
      pending.push(i);
    }
  };
  while (pending.length) {
    const i = pending.pop();
    if (i % width) visit(i - 1);
    if (i % width < width - 1) visit(i + 1);
    if (i >= width) visit(i - width);
    if (i + width < data.length) visit(i + width);
  }
}
export function stroke(g, from, to, tool) {
  const [x, y] = from,
    dx = to[0] - x,
    dy = to[1] - y,
    n = Math.max(Math.abs(dx), Math.abs(dy), 1);
  const radius = tool === "Eraser" ? 6 : tool === "Brush" ? 3 : 0;
  for (let j = 0; j <= n; j++) {
    const a = x + Math.round((dx * j) / n),
      b = y + Math.round((dy * j) / n);
    for (let row = -radius; row <= radius; row++) {
      const half = Math.floor(Math.sqrt((radius + 0.4) ** 2 - row ** 2));
      if (tool === "Eraser") g.clearRect(a - half, b + row, 2 * half + 1, 1);
      else g.fillRect(a - half, b + row, 2 * half + 1, 1);
    }
  }
}
