import Head from "next/head";
import { useState, useRef, useEffect } from "react";
const sprites = {
  face: `        kkkk  kk
      kkbbbbkkbk
     kbbbbbbbbbbkk
    kbggbbbbbbbbbbk
   kbgbbbbbbbbbbbbkk
   kbbbbbbbbbbbbbbbk
  kbbbbbkbbbkbbbbbbbk
  kbbkbkppkbpkbbkbbbk
  kbkppppppppppppkbk
  kbppkkkpppppkkkppbk
  kkpkwwwkpppkwwwkpkk
  kkkwwwwwkpkwwwwwkkk
 kppkwwbwwkkkwwbwwkppk
 kppkwwbwwkpkwwbwwkppk
  kppkwwwkpppkwwwkppk
   kppkkkpppppkkkppk
    kpppppkkppppppk
     kkpppppppppkk
      kokkkkkkkkok
     kooyoooooyoook
    koookooooookoook
    koookyyyyyykoook
    kkkkkkkkkkkkkkkk`,
  home: "....##..../...#..#.../..#....#../.#......#./#........#/.#......#./.#.####.#./.#.#..#.#./.#.#..#.#./.###..###."
    .replaceAll("/", "\n")
    .replaceAll(".", " "),
  folder:
    "........../.###....../#...#####./#........#/##########/#........#/#........#/#........#/.########./.........."
      .replaceAll("/", "\n")
      .replaceAll(".", " "),
  paper:
    ".######.../.#....##../.#....#.#./.#....###./.#......#./.#.####.#./.#......#./.#.###..#./.#......#./.########."
      .replaceAll("/", "\n")
      .replaceAll(".", " "),
  mail: "........../##########/##......##/#.#....#.#/#..#..#..#/#...##...#/#........#/#........#/##########/.........."
    .replaceAll("/", "\n")
    .replaceAll(".", " "),
  cat: "#........#/##......##/#.######.#/#........#/#..#..#..#/#........#/##..##..##/.#......#./..######../.........."
    .replaceAll("/", "\n")
    .replaceAll(".", " "),
  heart:
    "........../.###..###./#...##...#/#........#/#........#/.#......#./..#....#../...#..#.../....##..../.........."
      .replaceAll("/", "\n")
      .replaceAll(".", " "),
  pen: ".......#../......#.#./.....#...#/....#.#.#./...#...#../..#...#.../.#...#..../.##.#...../#..#....../###......."
    .replaceAll("/", "\n")
    .replaceAll(".", " "),
  erase:
    "......#.../.....#.#../....#...#./...#.....#/..#.#...#./.#...#.#../#.....#.../.#...#..../..#.#...../...#######"
      .replaceAll("/", "\n")
      .replaceAll(".", " "),
  chat: ".######.../#......#../#.......#./#.#.#.#.#./#.......#./#.......#./.##..###../..#.#...../..##....../.........."
    .replaceAll("/", "\n")
    .replaceAll(".", " "),
  signal:
    "........../........##/........##/.....##.##/.....##.##/..##.##.##/..##.##.##/..##.##.##/..##.##.##/.........."
      .replaceAll("/", "\n")
      .replaceAll(".", " "),
  battery:
    "........../........../#########./#.......#./#.#####.##/#.#####.##/#.......#./#########./........../.........."
      .replaceAll("/", "\n")
      .replaceAll(".", " "),
  code: "........../.....#..../.....#..../..#..#.#../.#..#...#./#...#....#/.#..#...#./..##...#../...#....../.........."
    .replaceAll("/", "\n")
    .replaceAll(".", " "),
  case: "...####.../...#..#.../##########/#........#/#........#/##########/#...##...#/#........#/#........#/##########"
    .replaceAll("/", "\n")
    .replaceAll(".", " "),
};
// Combine adjacent sprite pixels by ink so a portrait only needs a few SVG paths.
function spritePaths(rows, start = 0) {
  const paths = {};
  rows.forEach((row, y) =>
    [...row].forEach((ink, x) => {
      if (ink !== " ")
        paths[ink] =
          (paths[ink] || "") + "M" + x + " " + (y + start) + "h1v1h-1z";
    }),
  );
  return paths;
}
const inks = {
  k: "#263447",
  b: "#40485d",
  g: "#7699b3",
  p: "#ffdfba",
  s: "#e8a183",
  r: "#ff8589",
  y: "#ffda62",
  o: "#ff924f",
  w: "#fff",
};
function paint(rows, offset) {
  return Object.entries(spritePaths(rows, offset)).map(([ink, path]) => (
    <path key={ink} fill={inks[ink]} d={path} />
  ));
}
const face = sprites.face.split("\n");
face[16] = face[16].replace("kk", "pp");
const head = paint(face.slice(0, 19), 0),
  shirt = paint(face.slice(18), 18);
function Portrait({ active = true, speaking = false, cycles = 4 }) {
  return (
    <svg
      className={[
        "portrait",
        active ? "awake" : "",
        speaking ? "talking" : "",
      ].join(" ")}
      style={{ "--cycles": cycles }}
      viewBox="0 0 23 23"
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      {shirt}
      <g className="head">
        {head}
        <g className="blink">
          <path fill="#fff" d="M6 11h3v3H6zM14 11h3v3h-3z" />
          <path fill="#263447" d="M6 13h3v1H6zM14 13h3v1h-3z" />
        </g>
        <path fill="#ff9285" d="M7 16h2v1H7zM14 16h2v1h-2z" />
        <path
          className="smile"
          fill="#263447"
          d="M9 16h1v1H9zM10 17h3v1h-3zM13 16h1v1h-1z"
        />
        <g className="wide">
          <path fill="#263447" d="M9 16h5v2h-5zM10 18h3v1h-3z" />
          <path fill="#ff8589" d="M10 17h3v1h-3z" />
        </g>
        <path className="small-mouth" fill="#263447" d="M10 16h3v2h-3z" />
      </g>
    </svg>
  );
}
function Icon({ id }) {
  return (
    <svg
      aria-hidden="true"
      className="glyph"
      width="20"
      viewBox="0 0 10 10"
      shapeRendering="crispEdges"
    >
      <path fill="currentColor" d={spritePaths(sprites[id].split("\n"))["#"]} />
    </svg>
  );
}
import Skyline from "../Skyline";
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
  const [available, enable] = useState(false),
    [ai, toggle] = useState(false),
    [failed, warn] = useState(false);
  useEffect(() => {
    fetch("/api/chat")
      .then((r) => r.json())
      .then((v) => enable(v.enabled === true))
      .catch(() => {});
  }, []);
  const prev = messages.findLast((m) => !m.mine)?.id,
    choices = topics[prev]?.[2] || initial;
  useEffect(() => {
    let el = log.current;
    el.scrollTop = messages.length ? el.scrollHeight : 0;
  }, [messages, typing]);
  useEffect(() => () => timer.current?.abort(), []);
  async function send(key) {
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
    const controller = new AbortController();
    timer.current = controller;
    let reply = topics[id][1];
    warn(false);
    if (ai && body) {
      try {
        const history = [...messages, { body, mine: true }]
          .filter((m) => m.body)
          .slice(-9)
          .map((m) => ({ text: m.body, mine: !!m.mine }));
        const result = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ turns: history }),
          signal: AbortSignal.any([
            controller.signal,
            AbortSignal.timeout(21000),
          ]),
        });
        if (!result.ok) throw Error();
        const response = await result.json();
        if (!response.body) throw Error();
        reply = response.body;
      } catch {
        if (!controller.signal.aborted) warn(true);
      }
    } else await new Promise((done) => setTimeout(done, 520));
    if (controller.signal.aborted) return;
    set((m) => [...m, { id, body: reply }]);
    busy(false);
  }
  function reset() {
    timer.current?.abort();
    set([]);
    warn(false);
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
          g.fillStyle = "#263447";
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
        <link
          rel="preload"
          href="/koga-ink.woff"
          as="font"
          type="font/woff"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&display=swap"
        />
        <title>Koga | KogaChat</title>
        <meta
          name="description"
          content="Koga’s computer science portfolio, projects and resume."
        />
      </Head>
      <Skyline />
      <main>
        <header>
          <Icon id="chat" /> KogaChat <small>コガチャット</small>
          <aside>
            {time}
            <Icon id="signal" />
            <Icon id="battery" />
          </aside>
        </header>
        <div className="room">
          <b>Room A</b> Portfolio chat <button onClick={reset}>Restart</button>
        </div>
        <section ref={log} role="log" aria-label="Conversation" tabIndex={0}>
          <div className="event">
            {ai
              ? "GPT-6 Luna · Text history sent to OpenAI"
              : "Koga joined the room · Automated replies"}
          </div>
          <article className="welcome">
            <strong>Koga</strong>
            <div className="avatar">
              <Portrait active={!messages.length} />
            </div>
            <div>
              <b>こんにちは！</b>
              <h1>Hey, I’m Koga.</h1>Georgia Tech CS grad and Harumi co-founder.
            </div>
          </article>
          <article>
            <strong>Koga</strong>Ask me a question or send me a doodle.{" "}
            <Icon id="cat" />
          </article>
          {messages.map(({ body, image, mine, id }, i) => (
            <article className={mine ? "mine" : "reply"} key={i}>
              <strong>{mine ? "You" : "Koga"}</strong>
              {!mine && (
                <div className="avatar reply-face">
                  <Portrait
                    active={i === messages.length - 1}
                    speaking={i === messages.length - 1}
                    cycles={Math.min(
                      8,
                      Math.max(3, Math.ceil(body.length / 32)),
                    )}
                  />
                </div>
              )}
              <div className="message-text">
                {body}
                {image && <img alt="Your drawing" src={image} />}
                {id === "draw" && (
                  <div>
                    <Icon id="cat" /> <Icon id="heart" />
                  </div>
                )}
                {topics[id]?.[3] && <br />}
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
                  <button onClick={() => window.print()}>
                    Print / Save PDF
                  </button>
                )}
              </div>
            </article>
          ))}
          {failed && (
            <div className="event">Luna unavailable · Used a saved reply</div>
          )}
          {typing && <div className="event">Koga is typing...</div>}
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
                    job: "case",
                    skills: "code",
                    mini: "code",
                    leet: "code",
                  }[key] || "chat"
                }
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
                {k === "Draw" && <Icon id="pen" />}
                {k}
              </button>
            ))}
            {available ? (
              <button
                className="aitoggle"
                disabled={typing}
                aria-pressed={ai}
                title="Changing modes clears the chat. AI mode sends text to OpenAI."
                onClick={() => {
                  if (
                    !ai &&
                    !window.confirm(
                      "Start a new chat with GPT-6 Luna? Chat text will be sent to OpenAI. Drawings stay on this device.",
                    )
                  )
                    return;
                  reset();
                  toggle(!ai);
                }}
              >
                {ai ? "Luna on" : "Try Luna"}
              </button>
            ) : (
              <span>Local chat only</span>
            )}
          </div>
          <div className="compose">
            <div className="paper">
              <textarea
                ref={input}
                hidden={mode === "Draw"}
                aria-label="Message Koga"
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
        <h1>Koga</h1>github.com/andre-koga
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
