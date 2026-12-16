// Shared 16 by 16 sprite source for the interface and comparison sheet.
export const palette = {
  k: "#30314c",
  w: "#fffdf6",
  y: "#ffcf69",
  p: "#ff998e",
  m: "#70d9c1",
  b: "#a1bfff",
  s: "#d9deee",
};
export const icons = {};
let grid;
function start(name) {
  icons[name] = grid = Array.from({ length: 16 }, () => Array(16).fill(""));
}
function rect(x, y, w, h, c = "k") {
  for (let j = y; j < y + h; j++)
    for (let i = x; i < x + w; i++) grid[j][i] = c;
}
function block(x, y, w, h, c) {
  rect(x, y, w, h);
  if (c) rect(x + 1, y + 1, w - 2, h - 2, c);
}
function sprite(x, y, str) {
  str.split("/").forEach((r, j) =>
    [...r].forEach((c, i) => {
      if (c !== ".") rect(x + i, y + j, 1, 1, c);
    }),
  );
}
start("Pencil");
// Mirror across x + y = 15. Each diagonal slice has one material.
for (let y = 1; y < 15; y++) {
  for (let x = 1; x < 15; x++) {
    const along = x - y;
    const across = Math.abs(x + y - 15);
    if (across > 3 || along > 10) continue;
    let ink = "k";
    if (across < 3 && x > 1 && y < 14 && along < 10) {
      if (along >= 7) ink = "p";
      else if (along >= 5) ink = "s";
      else if (along >= -6) ink = "y";
      else if (along >= -10) ink = "w";
    }
    grid[y][x] = ink;
  }
}
start("Brush");
sprite(
  1,
  1,
  "...........kk./..........kbbk/.........kbbbk/........kbbbk./.......kbbbk../......kwkbk.../.....kwwkk..../...kkkswk...../..kmmkkk....../.kwmmmk......./.kmmmmk......./.kmmmk......../kmmmk........./kkkk..........",
);
start("Fill");
sprite(
  1,
  1,
  "....kk......../...k..k......./...k.kwk....../...kkwwwk...../...kwwswwk..../..kkwskswwk.../.kwkwwswwwkk../kwwwwwwwwkkwk./.kmmmmmmk..k../..kmmmmk...m../...kmmk...kmk./....kk...kmmmk/.........kmmmk/..........kkk.",
);
start("Eraser");
sprite(
  1,
  2,
  ".......kk...../......kppk..../.....kppppk.../....kppppppk../...kpkppppppk./..kwwpkppppk../.kwwwwpkppk.../kwwwwwwpkk..../.kwwwwwkk...../..kwwwkk....../...kkkk......./........kkkkkk",
);
start("Home");
for (let i = 0; i < 7; i++) {
  rect(7 - i, 1 + i, 2 + i * 2, 1);
  if (i) rect(8 - i, 1 + i, i * 2, 1, "w");
}
rect(2, 8, 12, 7);
rect(3, 8, 10, 6, "w");
rect(3, 13, 10, 1, "p");
start("Projects");
block(1, 4, 14, 10, "y");
block(1, 2, 7, 5, "y");
rect(2, 4, 5, 3, "y");
rect(7, 3, 1, 1);
rect(1, 6, 14, 1);
rect(2, 7, 12, 1, "w");
start("Resume");
block(3, 1, 10, 14, "w");
rect(10, 1, 3, 3, "");
sprite(9, 1, "k.../kk../kbk./kkkk");
rect(5, 6, 6, 1);
rect(5, 8, 6, 1);
rect(5, 10, 4, 1);
rect(4, 13, 8, 1, "b");
start("Contact");
block(1, 3, 14, 10, "w");
for (let i = 0; i < 6; i++) {
  rect(2 + i, 4 + i, 1, 1);
  rect(13 - i, 4 + i, 1, 1);
}
rect(7, 8, 2, 2, "p");
start("Chat");
block(1, 2, 14, 10, "w");
rect(4, 11, 5, 1, "w");
sprite(4, 11, "kwwwk/kwwk./kwk../kk...");
for (let i of [4, 7, 10]) rect(i, 6, 2, 2, "k");
rect(2, 3, 12, 1, "m");
start("Study");
block(2, 1, 12, 14, "w");
rect(3, 2, 10, 9, "b");
rect(5, 2, 1, 9);
rect(3, 11, 10, 1);
rect(7, 4, 4, 2, "w");
start("Work");
block(5, 2, 6, 5, "");
block(1, 5, 14, 9, "w");
rect(2, 6, 12, 3, "y");
rect(1, 9, 14, 1);
block(6, 8, 4, 3, "w");
start("Code");
block(1, 2, 14, 12, "w");
rect(2, 3, 12, 2, "m");
rect(1, 5, 14, 1);
sprite(4, 7, "..k..k../.k....k./k......k/.k....k./..k..k..");
start("Spark");
sprite(
  1,
  1,
  "......kk....../......kk....../.....kyyk...../.....kyyk...../....kyyyyk..../..kkyyyyyykk../kkyyyyyyyyyykk/kkyyyyyyyyyykk/..kkyyyyyykk../....kyyyyk..../.....kyyk...../.....kyyk...../......kk....../......kk......",
);
start("Undo");
sprite(
  1,
  2,
  "....k........./...kk........./..kmk........./.kmmkkkkkkk.../kmmmmmmmmmmk../.kmmkkkkkkmmk./..kmk.....kmmk/...kk.....kmmk/....k.....kmmk/.........kmmk./........kmmk../.......kkkk...",
);
start("Signal");
for (let i = 0; i < 3; i++) block(1 + i * 5, 10 - i * 4, 4, 4 + i * 4, "m");
start("Battery");
block(1, 4, 13, 8, "w");
rect(14, 6, 1, 4);
rect(3, 6, 9, 4, "m");
export function paths(name) {
  const result = {};
  icons[name].forEach((row, y) =>
    row.forEach((ink, x) => {
      if (ink)
        result[ink] = (result[ink] || "") + "M" + x + " " + y + "h1v1h-1z";
    }),
  );
  return Object.entries(result).map(([key, d]) => ({ fill: palette[key], d }));
}
