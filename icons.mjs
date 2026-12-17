// Shared 12 by 12 sprite source for the interface and comparison sheet.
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
  icons[name] = grid = Array.from({ length: 12 }, () => Array(12).fill(""));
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
for (let y = 0; y < 12; y++)
  for (let x = 0; x < 12; x++) {
    const across = Math.abs(x + y - 11),
      along = x - y;
    if (across > 2 || along > 9) continue;
    grid[y][x] =
      across === 2 || along === 9 || x === 0 || y === 11
        ? "k"
        : along >= 6
          ? "p"
          : along >= 4
            ? "s"
            : along >= -5
              ? "y"
              : along >= -8
                ? "w"
                : "k";
  }
start("Brush");
sprite(
  0,
  0,
  ".........kk./........kbbk/.......kbbk./......kbbk../.....kwbk.../....kwwk..../..kkksk...../.kwmmk....../.kmmmk....../.kmmk......./kmmk......../kkk.........",
);
start("Fill");
sprite(
  0,
  0,
  "...kk......./...k.k....../...kkwk...../...kwwwk..../..kkwwwwk.../.kwkwwwwwk../kwwwwwwwkkk./.kmmmmmk..k./..kmmmk...m./...kkk...kmk/.........kmk/..........k.",
);
start("Eraser");
sprite(
  0,
  1,
  "......kk..../.....kppk.../....kppppk../...kkpppppk./..kwwkpppk../.kwwwwkpk.../kwwwwwwk..../.kwwwwk...../..kkkk....../.......kkkkk",
);
start("Home");
for (let i = 0; i < 6; i++) {
  rect(5 - i, i, 2 + i * 2, 1);
  if (i) rect(6 - i, i, i * 2, 1, "w");
}
rect(1, 6, 10, 6);
rect(2, 6, 8, 5, "w");
rect(2, 10, 8, 1, "p");
start("Projects");
block(0, 3, 12, 8, "y");
block(0, 1, 6, 5, "y");
rect(1, 3, 4, 2, "y");
rect(0, 5, 12, 1);
rect(1, 6, 10, 1, "w");
start("Resume");
block(2, 0, 9, 12, "w");
rect(8, 0, 3, 3, "");
sprite(7, 0, "k.../kk../kbk./kkkk");
rect(4, 5, 5, 1);
rect(4, 7, 4, 1);
rect(3, 10, 7, 1, "b");
start("Contact");
block(0, 2, 12, 8, "w");
for (let i = 0; i < 5; i++) {
  rect(1 + i, 3 + i, 1, 1);
  rect(10 - i, 3 + i, 1, 1);
}
rect(5, 6, 2, 2, "p");
start("Chat");
block(0, 1, 12, 8, "w");
rect(1, 2, 10, 1, "m");
sprite(3, 8, "kwwk/kwk./kk..");
for (let x of [3, 5, 7]) rect(x, 5, 1, 1);
start("Study");
block(1, 0, 10, 12, "w");
rect(2, 1, 8, 7, "b");
rect(3, 1, 1, 7);
rect(2, 8, 8, 1);
rect(5, 3, 4, 1, "w");
start("Work");
block(3, 1, 6, 4, "");
block(0, 4, 12, 7, "w");
rect(1, 5, 10, 2, "y");
rect(0, 7, 12, 1);
block(4, 6, 4, 3, "w");
start("Code");
block(0, 1, 12, 10, "w");
rect(1, 2, 10, 1, "m");
rect(0, 3, 12, 1);
sprite(2, 4, "..k..k../.k....k./k......k/.k....k./..k..k..");
start("Spark");
sprite(
  0,
  0,
  ".....kk...../.....kk...../....kyyk..../....kyyk..../..kkyyyykk../kkyyyyyyyykk/kkyyyyyyyykk/..kkyyyykk../....kyyk..../....kyyk..../.....kk...../.....kk.....",
);
start("Undo");
sprite(
  0,
  1,
  "...k......../..kk......../.kmkkkkkkk../kmmmmmmmmmk./.kmkkkkkkkmk/..kk.....kmk/...k.....kmk/........kmk./.......kkk..",
);
start("Signal");
for (let i = 0; i < 3; i++) block(i * 4, 8 - i * 4, 3, 3 + i * 4, "m");
start("Battery");
block(0, 3, 11, 7, "w");
rect(11, 5, 1, 3);
rect(2, 5, 7, 3, "m");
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

start("Poems");
block(1, 1, 9, 11, "p");
block(2, 0, 9, 11, "w");
rect(3, 1, 1, 9, "p");
rect(5, 3, 4, 1);
rect(5, 5, 4, 1);
rect(5, 7, 2, 1);
start("Calculator");
block(1, 0, 10, 12, "b");
block(2, 1, 8, 4, "m");
for (const x of [3, 5, 7]) {
  rect(x, 6, 1, 1);
  rect(x, 8, 1, 1);
}
rect(3, 10, 3, 1);
rect(7, 9, 2, 2, "y");
start("Torii");
sprite(0, 0, "k..........k/kkkkkkkkkkkk/kppppppppppk/.kkkkkkkkkk./..kpk..kpk../.kkkkkkkkkk./.kppppppppk./.kkkkkkkkkk./..kpk..kpk../..kpk..kpk../..kpk..kpk../.kkkk..kkkk.");
