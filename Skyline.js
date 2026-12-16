import { useEffect, useRef } from "react";
export default function Skyline({ night }) {
  const ref = useRef();
  useEffect(() => {
    const canvas = ref.current;
    let timer;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function paint() {
      clearInterval(timer);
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
        g.fillStyle = night ? nightColors[c] || c : c;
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
      const nightColors = {
        "#b0cdee": "#383863",
        "#fff3ed": "#505487",
        "#fffbef": "#66639a",
        "#c2daf6": "#444877",
        "#ffffff90": "#a3b0ff40",
        "#8586bf": "#373762",
        "#9197cc": "#373563",
        "#626fa8": "#26294c",
        "#39476e": "#191e3e",
        "#303653": "#111227",
        "#ffcaad": "#9b76a6",
        "#d6ecff65": "#515688",
        "#ffdb93": "#ffd884",
        "#98528a": "#392a57",
        "#eb82a6": "#834982",
        "#ffb7c7": "#b96698",
        "#fff6d8": "#b3b5df",
      };
      const sky = night
        ? [
            "#121633",
            "#171d44",
            "#202855",
            "#283668",
            "#364078",
            "#504888",
            "#72538d",
            "#945c8b",
            "#b7628d",
            "#e4848b",
          ]
        : [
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
      if (night) {
        disc(w * 0.89, h * 0.23, 26, "#fff0bd");
        disc(w * 0.89 + 10, h * 0.23 - 6, 23, sky[3]);
      } else {
        disc(w * 0.89, h * 0.23, 32, "#ff997f");
        disc(w * 0.89, h * 0.23, 29, "#ffcc91");
      }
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
        if (d < 46)
          box(
            x,
            y,
            1,
            Math.max(0, 26 - d * 0.58 + 4 * Math.sin(x * 0.31) + rand(3)),
            cream,
          );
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
      const left = Math.floor(w * 0.047),
        right = Math.floor(w * 0.973);
      const top = Math.floor(h * 0.35),
        bottom = Math.floor(h * 0.58);
      // Connect each pair of insulators and continue into the next span offscreen.
      function cable(x0, y0, x1, y1, sag) {
        let last = y0;
        for (let x = x0; x <= x1; x++) {
          const t = (x - x0) / (x1 - x0);
          const y = Math.round(y0 + (y1 - y0) * t + 4 * sag * t * (1 - t));
          box(x, Math.min(y, last), 1, Math.abs(y - last) + 1, dark);
          last = y;
        }
      }
      for (const [dx, dy] of [
        [-8, 1],
        [8, 1],
        [-4, 10],
      ]) {
        const a = left + dx,
          b = right + dx;
        const sag = Math.min(h * 0.17, w * 0.12);
        cable(a - w, top + dy, a, top + dy, sag);
        cable(a, top + dy, b, bottom + dy, sag);
        cable(b, bottom + dy, b + w, bottom + dy, sag);
      }
      for (const [x, y] of [
        [left, top],
        [right, bottom],
      ]) {
        box(x - 1, y, 3, h, dark);
        for (let z of [3, 12]) {
          box(x - 10, y + z, 21, 2, dark);
          for (let a of [-8, -4, 4, 8]) box(x + a, y + z - 2, 2, 3, dark);
        }
        box(x + 2, y + 18, 5, 9, dark);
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
      const still = document.createElement("canvas");
      still.width = w;
      still.height = h;
      still.getContext("2d").drawImage(canvas, 0, 0);
      const particles = Array.from({ length: night ? 96 : 56 }, () => ({
        x: rand(w),
        y: rand(night ? h * 0.46 : h),
        speed: 6 + rand(10),
        phase: rand(70),
      }));
      function animate() {
        if (document.hidden) return;
        const t = motion.matches ? 0 : performance.now() / 1000;
        g.drawImage(still, 0, 0);
        for (const { x, y, speed, phase } of particles) {
          if (night) {
            const power = Math.sin((t * speed) / 7 + phase);
            box(x, y, 1, 1, power > 0 ? "#ffedb5" : "#988cc5");
            if (power > 0.88) {
              box(x - 1, y, 3, 1, "#ffe9bd");
              box(x, y - 1, 1, 3, "#fff7d5");
            }
          } else {
            const px = (x + t * 4 + 12 * Math.sin(t * 0.86 + phase) + w) % w,
              py = (y + t * speed) % h;
            box(px, py, 2, 1, "#ff98b5");
            box(
              px + Math.round(Math.cos(t * 2 + phase)),
              py - 1,
              2,
              1,
              "#ffe1e7",
            );
          }
        }
      }
      animate();
      if (!motion.matches && !document.hidden)
        timer = setInterval(animate, 100);
    }
    paint();
    window.addEventListener("resize", paint);
    motion.addEventListener("change", paint);
    document.addEventListener("visibilitychange", paint);
    return () => {
      clearInterval(timer);
      window.removeEventListener("resize", paint);
      motion.removeEventListener("change", paint);
      document.removeEventListener("visibilitychange", paint);
    };
  }, [night]);
  return <canvas aria-hidden="true" className="sky" ref={ref} />;
}
