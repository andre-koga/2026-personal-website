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
import { topics, match } from "../replies.mjs";
const initial = ["projects", "resume", "contact"];
export default function Page() {
  const [messages, set] = useState([]),
    [draft, edit] = useState(""),
    [typing, busy] = useState(false),
    [mode, change] = useState("ABC"),
    [tool, P] = useState("pen"),
    [ink, I] = useState(false),
    [time, C] = useState(""),
    [color, tint] = useState("#263447");
  const pad = useRef(),
    last = useRef(),
    log = useRef(),
    timer = useRef(),
    input = useRef(),
    stamps = useRef(0);
  const prev = messages.at(-1)?.id,
    choices = topics[prev]?.[2] || initial;
  useEffect(() => {
    let el = log.current;
    el.scrollTop = el.scrollHeight;
  }, [messages, typing]);
  useEffect(() => () => clearTimeout(timer.current), []);
  function send(key) {
    if (typing) return;
    const body = key ? topics[key][0] : draft.trim(),
      image = !key && ink ? pad.current.toDataURL() : null;
    if (!body && !image) return;
    const id = key || (body ? match(body, prev) : "draw");
    set((m) => [...m, { body, image, mine: true }]);
    busy(true);
    if (!key) {
      edit("");
      clear();
    }
    timer.current = setTimeout(() => {
      set((m) => [
        ...m,
        {
          id,
          body:
            id === prev
              ? "Here’s that info again. " + topics[id][1]
              : topics[id][1],
        },
      ]);
      busy(false);
    }, 520);
  }
  function reset() {
    clearTimeout(timer.current);
    set([]);
    busy(false);
    clear();
    edit("");
    change("ABC");
  }
  useEffect(() => {
    const tick = () => C(new Date().toTimeString().slice(0, 5));
    tick();
    let timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);
  function clear() {
    pad.current.width = 660;
    stamps.current = 0;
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
    g.strokeStyle = color;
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
          g.fillRect(28 + (stamps.current % 6) * 104 + x * 6, 25 + y * 6, 6, 6);
        }
      }),
    );
    stamps.current++;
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
        <div className="room">
          <b>Room A</b> Portfolio chat <button onClick={reset}>Restart</button>
        </div>
        <section ref={log} role="log" aria-label="Conversation" tabIndex={0}>
          <div className="event">Andre joined the room · Automated replies</div>
          <article className="welcome">
            <strong>Andre</strong>
            <div className="avatar">
              <Icon id="face" w={82} />
            </div>
            <div>
              <b>こんにちは！</b>
              <h1>Hey, I’m Andre Hiroshi Koga.</h1>I’m a Georgia Tech CS grad
              and co-founder of Harumi.
            </div>
          </article>
          <article>
            <strong>Andre</strong>What would you like to know? Ask me a question
            or send me a doodle. <Icon id="cat" w={27} />
          </article>
          {messages.map(({ body, image, mine, id }, i) => (
            <article className={mine ? "mine" : ""} key={i}>
              <strong>{mine ? "You" : "Andre"}</strong>
              {body}
              {image && <img alt="Your drawing" src={image} />}
              {id === "draw" && (
                <div>
                  <Icon id="cat" w={60} /> <Icon id="heart" />
                </div>
              )}
              {Object.entries(topics[id]?.[3] || {}).map(([label, url]) => (
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  key={url}
                  href={url}
                >
                  {label}
                </a>
              ))}
              {id === "resume" && (
                <button onClick={() => window.print()}>Print / Save PDF</button>
              )}
            </article>
          ))}
          {typing && <div className="event">Andre is typing...</div>}
        </section>
        <nav aria-label="Suggested messages">
          {choices.map((key, i) => (
            <button key={key} disabled={typing} onClick={() => send(key)}>
              <Icon
                id={
                  {
                    projects: "folder",
                    resume: "paper",
                    contact: "mail",
                    school: "home",
                    jp: "cat",
                    why: "heart",
                  }[key] || "chat"
                }
                w={22}
              />
              {topics[key][0]}
            </button>
          ))}
        </nav>
        <div className="console">
          <div className="modes">
            {["ABC", "123", "Draw"].map((k) => (
              <button
                key={k}
                aria-pressed={mode === k}
                onClick={() => change(k)}
              >
                {k === "Draw" && <Icon id="pen" w={17} />}
                {k}
              </button>
            ))}
            <span>Local chat only</span>
          </div>
          <div className="compose">
            <div className="paper">
              <textarea
                ref={input}
                hidden={mode === "Draw"}
                aria-label="Message Andre"
                maxLength={280}
                value={draft}
                placeholder="Ask me anything…"
                onChange={(e) => edit(e.target.value)}
                onKeyDown={(e) => {
                  if (
                    e.key === "Enter" &&
                    !e.shiftKey &&
                    !e.nativeEvent.isComposing
                  ) {
                    e.preventDefault();
                    send();
                  }
                }}
              />
              <canvas
                ref={pad}
                width="660"
                height="110"
                hidden={mode !== "Draw"}
                aria-label="Draw here"
                onPointerDown={(e) => draw(e, true)}
                onPointerMove={(e) => draw(e, false)}
              />
              {mode === "Draw" && !ink && <em>Draw here…</em>}
              {ink && mode !== "Draw" && <small>Drawing attached</small>}
              {draft && mode === "Draw" && <small>Text attached</small>}
            </div>
            <div className="actions">
              <button
                disabled={typing || (!draft.trim() && !ink)}
                onClick={() => send()}
              >
                Send
              </button>
              <button
                onClick={() => {
                  edit("");
                  clear();
                }}
              >
                Clear
              </button>
            </div>
          </div>
          {mode === "Draw" ? (
            <div className="brushes">
              {["pen", "erase", "cat", "heart"].map((id, i) => (
                <button
                  key={id}
                  title={id}
                  aria-label={id}
                  aria-pressed={tool === id}
                  onClick={() => (i < 2 ? P(id) : stamp(id))}
                >
                  <Icon id={id} />
                </button>
              ))}
              {["#263447", "#e04c62", "#2665cc", "#078570", "#ed882e"].map(
                (c) => (
                  <button
                    key={c}
                    aria-label={"Ink " + c}
                    aria-pressed={color === c && tool === "pen"}
                    onClick={() => {
                      tint(c);
                      P("pen");
                    }}
                  >
                    <i style={{ background: c }} />
                  </button>
                ),
              )}
            </div>
          ) : (
            <div className="keys">
              {(mode === "ABC"
                ? ["qwertyuiop", "asdfghjkl", "zxcvbnm"]
                : ["1234567890", "@#$%&*+-=", "()[]/:;"]
              ).map((row) => (
                <div key={row}>
                  {[...row].map((k) => (
                    <button
                      key={k}
                      onClick={() => edit((d) => (d + k).slice(0, 280))}
                    >
                      {k}
                    </button>
                  ))}
                </div>
              ))}
              <div>
                {[",", ".", "space", "?", "!", "Del"].map((k) => (
                  <button
                    key={k}
                    onClick={() =>
                      edit((d) =>
                        k === "Del"
                          ? Array.from(d).slice(0, -1).join("")
                          : (d + (k === "space" ? " " : k)).slice(0, 280),
                      )
                    }
                  >
                    {k}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <div className="print">
        <h1>Andre Hiroshi Koga</h1>github.com/andre-koga
        <h2>Experience & education</h2>
        {topics.resume[1]}
        <h2>Selected projects</h2>
        {["mini", "jp", "leet"].map((k) => (
          <div key={k}>
            <h3>{topics[k][0]}</h3>
            {topics[k][1]}
            <br />
            {Object.values(topics[k][3])[0]}
          </div>
        ))}
      </div>
    </>
  );
}
