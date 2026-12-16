import { useEffect, useRef } from "react";
export default function Skyline() {
  const ref = useRef();
  useEffect(() => {
    const canvas = ref.current;
    function paint() {
      const unit = parseFloat(
        getComputedStyle(canvas).getPropertyValue("--px"),
      );
      const w = (canvas.width = Math.max(1, Math.ceil(innerWidth / unit))),
        h = (canvas.height = Math.max(1, Math.ceil(innerHeight / unit))),
        g = canvas.getContext("2d");
      canvas.style.width = w * unit + "px";
      canvas.style.height = h * unit + "px";
      let seed = 35;
      const rand = (n) =>
        Math.floor(((seed = (seed * 16807) % 2147483647) / 2147483647) * n);
      function box(x, y, a, b, c) {
        g.fillStyle = c;
        g.fillRect(Math.floor(x), Math.floor(y), Math.round(a), Math.round(b));
      }
      function disc(x, y, r, c) {
        for (let j = -r; j <= r; j++) {
          let n = Math.floor(Math.sqrt(r * r - j * j));
          box(x - n, y + j, 2 * n + 1, 1, c);
        }
      }
      const dark = "#303653",
        cream = "#fff6d8";
      const sky = [
        "#6093df",
        "#71a8ed",
        "#87bcf3",
        "#9dcff8",
        "#addff9",
        "#c1edf6",
        "#d5eff1",
        "#ffe5cc",
        "#ffcaad",
        "#ffb196",
      ];
      sky.forEach((c, i) => {
        let y = Math.floor(i * h * 0.073);
        box(0, y, w, h, c);
        for (let x = i % 2; x < w; x += 2) box(x, y - 1, 1, 1, c);
      });
      disc(w * 0.89, h * 0.23, 32, "#ff997f");
      disc(w * 0.89, h * 0.23, 29, "#ffcc91");
      function cloud(x, y, n) {
        for (let j = 0; j < n; j++) {
          let r = 6 + rand(16);
          disc(x + j * 10, y - r, r, "#b0cdee");
          disc(x + j * 10 - 1, y - r - 2, r, "#fff3ed");
        }
        box(x - 12, y - 5, n * 10 + 17, 4, "#fffbef");
        box(x - 6, y - 1, n * 10, 2, "#c2daf6");
      }
      cloud(-8, h * 0.23, 12);
      cloud(w - 80, h * 0.33, 10);
      cloud(13, h * 0.48, 9);
      for (let i = 0; i < 45; i++)
        box(rand(w), rand(h * 0.45), rand(9) + 3, 1, "#ffffff90");
      for (let i = 0; i < 20; i++) {
        let x = rand(w),
          y = rand(h * 0.28);
        box(x - 1, y, 3, 1, cream);
        box(x, y - 1, 1, 3, cream);
      }
      for (let x = 0; x < w; x++) {
        let d = Math.abs(x - w * 0.105),
          y = Math.floor(h * 0.42 + Math.max(0, d - 10) * 0.81);
        box(x, y, 1, h, "#8586bf");
        if (d < 314 + rand(20))
          box(x, y, 1, Math.max(0, 28 - d * 0.65 + rand(12)), cream);
      }
      for (let j = 0; j < 3; j++) {
        for (let x = -5; x < w;) {
          let a = 14 + rand(20),
            y = Math.floor(h * (0.62 + j * 0.145)) - rand(36),
            c = ["#9197cc", "#626fa8", "#39476e"][j];
          box(x + 2, y - 3, 5, 4, c);
          box(x + 3, y - 7, 1, 5, c);
          box(x, y, a, h, c);
          box(x, y, a, 1, "#ffcaad");
          box(x + a - 4, y + 1, 4, h, "#36376244");
          for (let b = 2; b < a - 3; b += 6)
            for (let z = y + 4; z < h; z += 7)
              box(x + b, z, 2, 2, rand(4) ? "#d6ecff65" : "#ffdb93");
          x += a + 1;
        }
      }
      let tx = Math.floor(w * 0.915),
        ty = Math.floor(h * 0.39);
      for (let y = 0; y < h * 0.42; y++) {
        let a = Math.floor((y / h) ** 2 * 128),
          c = y % 14 < 5 ? cream : "#e05a5c";
        box(tx - a, ty + y, 2, 1, c);
        box(tx + a, ty + y, 2, 1, c);
        if (y % 7 === 0) box(tx - a, ty + y, 2 * a + 2, 1, c);
      }
      box(tx - 5, ty + 44, 12, 5, dark);
      box(tx - 4, ty + 45, 10, 2, cream);
      for (let i = 0; i < 2; i++) {
        let x = Math.floor(i ? w * 0.973 : w * 0.047),
          y = Math.floor(h * (i ? 0.58 : 0.35));
        box(x - 1, y, 3, h, dark);
        for (let z of [3, 12]) {
          box(x - 10, y + z, 21, 2, dark);
          for (let a of [-8, -4, 4, 8]) box(x + a, y + z - 2, 2, 3, dark);
        }
        box(x + 2, y + 18, 5, 9, dark);
        for (let k = -12; k < w * 0.28; k++)
          for (let offset of [1, 10, 14]) {
            box(
              x + (i ? -k : k),
              y + offset + Math.floor(k * 0.68 - (k * k) / (w * 0.82)),
              1,
              1,
              dark,
            );
          }
      }
      for (let i = 0; i < 2; i++)
        for (let j = 0; j < 52; j++) {
          let x = rand(88),
            y = rand(32) - x * 0.25;
          if (i) x = w - x;
          disc(x, y, 9, "#98528a");
          disc(x, y - 3, 8, "#eb82a6");
          disc(x - 1, y - 6, 6, "#ffb7c7");
          box(x, y - 5, 2, 1, cream);
        }
      for (let i = 0; i < 80; i++) {
        let x = rand(w),
          y = rand(h);
        box(x, y, 2, 1, "#ffafc9");
        box(x + 1, y - 1, 2, 1, "#ffe1e7");
      }
    }
    paint();
    window.addEventListener("resize", paint);
    return () => window.removeEventListener("resize", paint);
  }, []);
  return <canvas aria-hidden="true" className="sky" ref={ref} />;
}
