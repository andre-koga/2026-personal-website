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
import { paths } from "../icons.mjs";
import { stroke, flood } from "../drawing.mjs";
function Icon({ id }) {
  return (
    <svg
      aria-hidden="true"
      className="glyph"
      width="32"
      height="32"
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
    >
      {paths(id).map(({ d, fill }) => (
        <path key={fill} fill={fill} d={d} />
      ))}
    </svg>
  );
}
import Skyline from "../Skyline";
import { topics, match } from "../replies.mjs";
const shortLabels = {
  projects: "Work",
  resume: "Resume",
  contact: "Contact",
  mini: "MiniLang",
  jp: "Verbs",
  leet: "AnyLeet",
  why: "Why CS?",
  school: "School",
  job: "Harumi",
  skills: "Stack",
  about: "About",
};
const initial = ["projects", "resume", "contact"];
export default function Page() {
  const [messages, set] = useState([]),
    [draft, edit] = useState(""),
    [typing, busy] = useState(false),
    [mode, change] = useState("ABC"),
    [tool, P] = useState("Pencil"),
    [ink, I] = useState(false),
    [time, C] = useState(""),
    [color, tint] = useState("#263447");
  const pad = useRef(),
    last = useRef(),
    log = useRef(),
    timer = useRef(),
    input = useRef(),
    historyRef = useRef([]);
  const [canUndo, setUndo] = useState(false);
  const [available, enable] = useState(false),
    [ai, toggle] = useState(false),
    [failed, warn] = useState(false);
  useEffect(() => {
    fetch("/api/chat")
      .then((r) => r.json())
      .then((v) => enable(v.enabled === true))
      .catch(() => {});
  }, []);
  // Allocate one canvas sample per design pixel. Preserve an active sketch on resize.
  useEffect(() => {
    if (mode !== "Draw" || ink || canUndo) return;
    const canvas = pad.current,
      consoleBox = canvas.closest(".console");
    const fit = () => {
      const unit = parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue("--px"),
      );
      const room = canvas.parentElement;
      const width = matchMedia("(max-width:760px)").matches
        ? consoleBox.querySelector(".compose").clientWidth - 4
        : room.clientWidth;
      canvas.width = Math.min(320, Math.floor(width / unit));
      canvas.height = 144;
      canvas.style.width = canvas.width * unit + "px";
      canvas.style.height = canvas.height * unit + "px";
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(consoleBox);
    return () => observer.disconnect();
  }, [mode, ink, canUndo]);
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
    set((m) => [
      ...m,
      { body, image, imageWidth: pad.current.width, mine: true },
    ]);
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
  function snapshot() {
    const c = pad.current;
    return c
      .getContext("2d", { willReadFrequently: true })
      .getImageData(0, 0, c.width, c.height);
  }
  function remember() {
    historyRef.current.push(snapshot());
    if (historyRef.current.length > 20) historyRef.current.shift();
    setUndo(true);
  }
  function restore() {
    const frame = historyRef.current.pop();
    if (!frame) return;
    pad.current.getContext("2d").putImageData(frame, 0, 0);
    setUndo(!!historyRef.current.length);
    I(new Uint32Array(frame.data.buffer).some(Boolean));
  }
  function clear(keep = false) {
    if (keep) remember();
    else {
      historyRef.current = [];
      setUndo(false);
    }
    const c = pad.current;
    c.getContext("2d", { willReadFrequently: true }).clearRect(
      0,
      0,
      c.width,
      c.height,
    );
    last.current = null;
    I(false);
  }
  function draw(e, start) {
    const c = pad.current,
      b = c.getBoundingClientRect();
    if (!e.isPrimary || e.button > 0) return;
    const x = Math.max(
      0,
      Math.min(
        c.width - 1,
        Math.floor(((e.clientX - b.left) * c.width) / b.width),
      ),
    );
    const y = Math.max(
      0,
      Math.min(
        c.height - 1,
        Math.floor(((e.clientY - b.top) * c.height) / b.height),
      ),
    );
    if (start) {
      remember();
      c.setPointerCapture(e.pointerId);
    } else if (!c.hasPointerCapture(e.pointerId) || !last.current) return;
    const g = c.getContext("2d");
    g.fillStyle = color;
    if (tool === "Fill") {
      if (!start) return;
      const frame = snapshot();
      g.fillRect(x, y, 1, 1);
      const paint = new Uint32Array(g.getImageData(x, y, 1, 1).data.buffer)[0];
      flood(
        new Uint32Array(frame.data.buffer),
        c.width,
        y * c.width + x,
        paint,
      );
      g.putImageData(frame, 0, 0);
      I(true);
      last.current = null;
      return;
    }
    stroke(g, start ? [x, y] : last.current, [x, y], tool);
    last.current = [x, y];
    if (tool !== "Eraser") I(true);
  }
  function finish() {
    last.current = null;
    I(new Uint32Array(snapshot().data.buffer).some(Boolean));
  }
  return (
    <>
      <Head>
        <link
          rel="preload"
          href="/koga-mono.woff"
          as="font"
          type="font/woff"
          crossOrigin="anonymous"
        />
        <title>Koga | KogaChat</title>
        <meta
          name="description"
          content="Koga’s computer science portfolio, projects and resume."
        />
      </Head>
      <Skyline />
      <main className={mode === "Draw" ? "drawing" : ""}>
        <header>
          <Icon id="Chat" /> KogaChat <small>コガチャット</small>
          <aside>
            {time}
            <Icon id="Signal" />
            <Icon id="Battery" />
          </aside>
        </header>
        <div className="room">
          <b>Room A</b> <span className="room-label">Portfolio chat</span>{" "}
          <button onClick={reset}>Restart</button>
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
            <Icon id="Spark" />
          </article>
          {messages.map(({ body, image, imageWidth, mine, id }, i) => (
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
                {image && (
                  <img
                    style={{ width: "calc(" + imageWidth + " * var(--px))" }}
                    alt="Your drawing"
                    src={image}
                  />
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
            <button
              key={key}
              aria-label={topics[key][0]}
              disabled={typing}
              onClick={() => send(key)}
            >
              <Icon
                id={
                  {
                    projects: "Projects",
                    resume: "Resume",
                    contact: "Contact",
                    school: "Home",
                    jp: "Study",
                    why: "Spark",
                    job: "Work",
                    skills: "Code",
                    mini: "Code",
                    leet: "Code",
                  }[key] || "Chat"
                }
              />
              <span className="full">{topics[key][0]}</span>
              <span className="compact">{shortLabels[key]}</span>
            </button>
          ))}
        </nav>
        <div className="console">
          <div className="modes">
            {["ABC", "123", "Draw"].map((k) => (
              <button
                key={k}
                aria-label={k}
                aria-pressed={mode === k}
                onClick={() => change(k)}
              >
                {k === "Draw" ? (
                  <>
                    <Icon id="Pencil" />
                    <span className="draw-label">Draw</span>
                  </>
                ) : (
                  k
                )}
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
                width="320"
                height="144"
                onLostPointerCapture={finish}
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
                  if (mode !== "Draw") edit("");
                  if (mode !== "Draw" || ink) clear(mode === "Draw");
                }}
              >
                Clear
              </button>
            </div>
          </div>
          {mode === "Draw" ? (
            <div className="brushes">
              {["Pencil", "Brush", "Fill", "Eraser"].map((id) => (
                <button
                  key={id}
                  title={id}
                  aria-label={id}
                  aria-pressed={tool === id}
                  onClick={() => P(id)}
                >
                  <Icon id={id} />
                </button>
              ))}
              <button
                title="Undo"
                aria-label="Undo"
                disabled={!canUndo}
                onClick={restore}
              >
                <Icon id="Undo" />
              </button>
              {["#263447", "#e04c62", "#2665cc", "#078570", "#ed882e"].map(
                (c) => (
                  <button
                    key={c}
                    aria-label={"Ink " + c}
                    aria-pressed={color === c}
                    onClick={() => {
                      tint(c);
                      if (tool === "Eraser") P("Pencil");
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
