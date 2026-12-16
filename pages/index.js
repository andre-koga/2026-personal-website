import Head from "next/head";
import { useState, useRef, useEffect } from "react";
const sprites = {
  face: `       kkkk  kk
     kkbbbbkkbk
    kbbbbbbbbbbkk
   kbggbbbbbbbbbk
  kbgbbbbbbbbbbbbkk
  kbbbbbbbbbbbbbbk
 kbbbbbkbbbkbbbbbbk
 kbbkbk bkpkbbkbbbk
 kbkppppppppkppkbk
  kkkkkkkpkkkkkkbk
 kpkwwbwkkkwwbwkppk
 kpkwwbwkpkwwbwkppk
  kskkkkpppkkkkssk
   kprrpppppprrpk
    kpppkkkppppk
     kkppppppkk
    kokkkkkkkook
   kooyoooooyoook
  koookoooookoook
  koookyyyyykoook
  kkkkkkkkkkkkkkk`,
  home: `     kk
    kook
   kooook
  kooyyook
 kooyyyyook
kkkyyyyyykkk
  kwwwwwwk
  kwwkkwwk
  kwwkbwwk
  kwwkbwwk
  kkkkkkkk`,
  folder: ` kkkk
kyyyyk
kyyyykkkkkkk
kyyyyyyyyyyk
kkkkkkkkkkkkk
kwwwwwwwwwwwk
kyyyyyyyyyyyk
kyyyyyyyyyyok
kyyyyyyyyyyok
kooooooooook
 kkkkkkkkkk`,
  paper: ` kkkkkkk
 kwwwwwkk
 kwwwwwkwk
 kwwwwwkkkk
 kwgggwwwwk
 kwwwwwwwwk
 kwggggggwk
 kwwwwwwwwk
 kwggggwwwk
 kwwwwwwwwk
 kkkkkkkkkk`,
  mail: `kkkkkkkkkkkkk
kwrrrrrrrrrwk
krwrrrrrrrwrk
krrwrrrrrwrrk
krrrwrrrwrrrk
krrrkwrwkrrrk
krrkrrwrrkrrk
krkrrrrrrrkrk
kkkkkkkkkkkkk`,
  cat: ` k       k
 krk     krk
 krrkkkkkrrk
 kwwwwwwwwwk
kwwwkwwwkwwwk
kwwwkwwwkwwwk
kwrrwwkwwrrwk
 kwwwwwwwwwk
  kkkkkkkkk`,
  pen: `        kk
       krrk
      kwrrk
     kyk wk
    kyyyk
   kyyyk
  kyyyk
 kyyyk
 kppk
kbkk
kk`,
  erase: `      kkk
     krrrk
    krrrrrk
   krrrrrrk
  kkkrrrrk
 kwwwkrrk
kwwwwwkk
 kwwwk
  kkkkkkkkk`,
  chat: ` kkkkkkkkkkk
kwwwwwwwwwwwk
kwwwwwwwwwwwk
kwkkwkkwkkwwk
kwwwwwwwwwwwk
kwwwwwwwwwwwk
 kkkkwwkkkkk
    kwk
    kk`,
  heart: ` kk   kk
krrk krrk
kwrrkrrrk
krrrrrrrk
 krrrrrk
  krrrk
   krk
    k`,
};
function Icon({ id, w = 28 }) {
  let rows = sprites[id].split("\n");
  return (
    <svg
      aria-hidden="true"
      width={w}
      viewBox={
        "0 0 " + Math.max(...rows.map((x) => x.length)) + " " + rows.length
      }
      shapeRendering="crispEdges"
    >
      {rows.map((row, y) =>
        [...row].map(
          (c, x) =>
            c != " " && (
              <rect
                key={x}
                x={x}
                y={y}
                width="1"
                height="1"
                fill={
                  {
                    k: "#263447",
                    b: "#40485d",
                    g: "#7699b3",
                    p: "#ffdfba",
                    s: "#e8a183",
                    r: "#ff8589",
                    y: "#ffda62",
                    o: "#ff924f",
                    w: "#fff",
                  }[c]
                }
              />
            ),
        ),
      )}
    </svg>
  );
}
function Skyline() {
  return (
    <svg
      className="sky"
      viewBox="0 0 1440 850"
      preserveAspectRatio="xMidYMax slice"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <defs>
        <g id="cloud">
          <path
            fill="#f8fffa"
            d="M0 40h21V29h23V12h14V0h44v8h14v17h32v9h18v9h25v6H0z"
          />
          <path fill="#cbf4e9" d="M12 49h177v6H12z" />
        </g>
      </defs>
      {[
        [36, 154, 1.35],
        [1130, 74, 1.1],
        [1230, 345, 1.6],
        [-80, 430, 1.7],
        [340, 35, 0.7],
      ].map(([x, y, s]) => (
        <use
          key={x}
          href="#cloud"
          transform={`translate(${x} ${y}) scale(${s})`}
        />
      ))}
      <circle cx="1270" cy="224" r="66" fill="#ffac91" />
      {[0, 1, 2].map((j) => (
        <g key={j} fill={["#91d3c6", "#62b3ae", "#39858b"][j]}>
          {Array.from({ length: 32 }, (_, i) => {
            let h =
              45 +
              Math.floor((1 + Math.sin(i * 36 + j * 12)) * 55) +
              (2 - j) * 46;
            return (
              <g key={i} transform={`translate(${i * 48 - j * 14} ${850 - h})`}>
                <path d={`M0 0h9v-8h19v8h20v${h}H0z`} />
                {Array.from({ length: 15 }, (_, n) => (
                  <rect
                    key={n}
                    x={6 + (n % 3) * 13}
                    y={9 + Math.floor(n / 3) * 16}
                    width="7"
                    height="8"
                    fill={n % 7 == i % 6 ? "#ffe5a4" : "#d4fff3"}
                    opacity={j ? ".65" : ".35"}
                  />
                ))}
              </g>
            );
          })}
        </g>
      ))}
      <g fill="#366374">
        {[126, 1310].map((x, i) => (
          <g key={x} transform={`translate(${x} ${i ? 486 : 322})`}>
            <path d="M-6 0h12v540H-6zM-58 22H58v7H-58zM-42 64h84v6h-84zM7 90h20v45H7z" />
            {[-48, -25, 25, 48].map((a) => (
              <rect key={a} x={a - 4} y="10" width="8" height="14" />
            ))}
          </g>
        ))}
      </g>
      <path
        fill="none"
        stroke="#366374"
        strokeWidth="3"
        d="M-50 244Q80 352 174 344Q765 920 1358 508Q1470 485 1510 420M-50 296Q28 349 78 344Q720 950 1262 508Q1420 532 1540 390M-50 380Q60 416 126 389Q720 1020 1310 552Q1450 548 1530 478"
      />
    </svg>
  );
}
const gh = "https://github.com/andre-koga";
const labels = ["Profile", "Projects", "Résumé", "Contact"];
export default function Page() {
  const [tab, T] = useState(0),
    [time, C] = useState(""),
    [tool, P] = useState("pen"),
    [sent, S] = useState(""),
    [ink, I] = useState(false),
    pad = useRef(),
    last = useRef();
  useEffect(() => {
    const tick = () => C(new Date().toTimeString().slice(0, 5));
    tick();
    let timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);
  function clear() {
    pad.current.width = 660;
    I(false);
  }
  function draw(e, start) {
    let c = pad.current,
      b = c.getBoundingClientRect(),
      x = Math.round(((e.clientX - b.left) * 660) / b.width),
      y = Math.round(((e.clientY - b.top) * 110) / b.height),
      g = c.getContext("2d");
    if (start) c.setPointerCapture(e.pointerId);
    else if (!c.hasPointerCapture(e.pointerId)) return;
    g.globalCompositeOperation =
      tool == "erase" ? "destination-out" : "source-over";
    g.strokeStyle = "#263447";
    g.lineWidth = tool == "erase" ? 22 : 3;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(...(start ? [x, y] : last.current));
    g.lineTo(x, y);
    g.stroke();
    last.current = [x, y];
    I(true);
  }
  function stamp(id) {
    let g = pad.current.getContext("2d");
    g.globalCompositeOperation = "source-over";
    sprites[id].split("\n").forEach((r, y) =>
      [...r].forEach((c, x) => {
        if (c != " ") {
          g.fillStyle = c == "r" ? "#ff8188" : c == "w" ? "white" : "#263447";
          g.fillRect(ink ? 470 + x * 6 : 72 + x * 6, 25 + y * 6, 6, 6);
        }
      }),
    );
    I(true);
  }
  return (
    <>
      <Head>
        <title>Andre Hiroshi Koga | KogaChat</title>
        <meta
          name="description"
          content="Andre Koga’s computer science portfolio, projects and résumé."
        />
      </Head>
      <Skyline />
      <main>
        <header>
          <Icon id="chat" w={34} /> KogaChat <small>コガチャット</small>
          <aside>
            {time}
            <svg width="64" height="20" fill="currentColor" aria-hidden="true">
              <path d="M0 15h4v4H0zm6-5h4v9H6zm6-5h4v14h-4zm6-5h4v19h-4zM32 2h29v5h3v6h-3v5H32z" />
              <path fill="#55d7ba" d="M35 5h23v10H35z" />
            </svg>
          </aside>
        </header>
        <section>
          <div className="room">
            <b>Room A</b> {labels[tab]}{" "}
            <span>{["プロフィール", "作品", "履歴書", "連絡先"][tab]}</span>
          </div>
          <article key={tab}>
            <strong>Andre</strong>
            {
              [
                <div className="intro">
                  <div className="portrait">
                    <Icon id="face" w={114} />
                  </div>
                  <div>
                    <b className="jp">こんにちは！ 古賀寛志です</b>
                    <h1>Andre Hiroshi Koga</h1>
                    <p>Georgia Tech CS grad • CTO & co-founder at Harumi</p>
                  </div>
                </div>,
                <div>
                  {[
                    [
                      "MiniLang",
                      "minilang",
                      "Comparing four ML models for language detection.",
                    ],
                    [
                      "Doushikei",
                      "japanese-verb-conjugator",
                      "Practice Japanese conjugation with romaji input.",
                    ],
                    [
                      "AnyLeet",
                      "leetcode-anywhere",
                      "Solve coding problems and run tests offline.",
                    ],
                  ].map(([n, u, d]) => (
                    <p key={u}>
                      <a href={gh + "/" + u}>{n}</a> {d}
                    </p>
                  ))}
                </div>,
                <div>
                  <h2>Andre Hiroshi Koga</h2>
                  <p>CTO & co-founder · Harumi</p>
                  <p>BS in Computer Science with honors · Georgia Tech</p>
                  <p>Former board member · Big Data Big Impact</p>
                  <a href={gh + "/blob/main/coursework.md"}>Coursework</a>{" "}
                  <button onClick={() => window.print()}>
                    Print / Save PDF
                  </button>
                </div>,
                <div>
                  <h2>Let’s talk!</h2>
                  <p>Interested in AI, game design or learning Japanese?</p>
                  <p>
                    Find me on <a href={gh}>GitHub</a> or message me on{" "}
                    <a href="https://www.linkedin.com/in/andrehkoga/">
                      LinkedIn
                    </a>
                    .
                  </p>
                </div>,
              ][tab]
            }
          </article>
          <div className="note">
            <Icon id="cat" w={42} />
            {sent ? (
              <>
                <img src={sent} alt="Your local sketch" />
                <button onClick={() => S("")}>Clear</button>
              </>
            ) : tab === 0 ? (
              <span>
                I’m exploring new approaches to AI and video game design.
                <br />
                Check out my projects or draw something below!
              </span>
            ) : (
              <span>
                {
                  [
                    "",
                    "Select a project to see its code on GitHub.",
                    "My projects span machine learning, web apps and developer tools.",
                    "Sketches stay on this device.",
                  ][tab]
                }
              </span>
            )}
          </div>
        </section>
        <nav>
          {labels.map((s, i) => (
            <button key={s} aria-pressed={i === tab} onClick={() => T(i)}>
              <Icon id={["home", "folder", "paper", "mail"][i]} />
              {s}
            </button>
          ))}
        </nav>
        <footer>
          <div className="tools">
            {["pen", "erase", "cat", "heart"].map((id, i) => (
              <button
                key={id}
                aria-label={i < 2 ? id : "Stamp " + id}
                aria-pressed={tool === id}
                onClick={() => (i < 2 ? P(id) : stamp(id))}
              >
                <Icon id={id} w={24} />
              </button>
            ))}
          </div>
          <div className="pad">
            {!ink && <em>Draw here...</em>}
            <canvas
              ref={pad}
              width="660"
              height="110"
              aria-label="Local sketchpad"
              onPointerDown={(e) => draw(e, true)}
              onPointerMove={(e) => draw(e, false)}
            />
          </div>
          <div className="actions">
            <button
              title="Post sketch locally"
              onClick={() => {
                if (!ink) stamp("heart");
                S(pad.current.toDataURL());
                clear();
              }}
            >
              Send
            </button>
            <button onClick={clear}>Clear</button>
          </div>
        </footer>
      </main>
    </>
  );
}
