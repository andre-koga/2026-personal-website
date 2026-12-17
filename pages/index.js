import Head from "next/head";
import { flushSync } from "react-dom";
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
      width="24"
      height="24"
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
    >
      {paths(id).map(({ d, fill }) => (
        <path key={fill} fill={fill} d={d} />
      ))}
    </svg>
  );
}
import Skyline from "../Skyline";
import { locale } from "../locales.mjs";
import { match } from "../replies.mjs";
const apps = [
  { host: "al", en: "AnyLeet · Coding practice", pt: "AnyLeet · Prática de programação", ja: "AnyLeet · コーディング練習" },
  { host: "th", en: "Pensamentos · Poetry", pt: "Pensamentos · Poesia", ja: "Pensamentos · 詩集" },
  { host: "nu", en: "Numerus · Calculator", pt: "Numerus · Calculadora", ja: "Numerus · 電卓" },
  { host: "jp", en: "Japanese verb practice", pt: "Prática de verbos japoneses", ja: "日本語動詞活用練習" },
];
const shortLabels = {
  apps: "Apps",
  models: "AI & ML",
  tools: "Tools",
  up: "Upwards",
  ease: "Ease",
  buzz: "Buzzify",
  insight: "InsightAI",
  crystal: "Crystal",
  symbol: "Symbolizer",
  noic: "NOIC",
  projects: "Work",
  resume: "Resume",
  contact: "Contact",
  ranking: "Ranking",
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
  const [lang, setLang] = useState("en");
  const { ui: t, topics, short } = locale(lang);
  const [night, setNight] = useState(false);
  useEffect(() => {
    try {
      const saved = localStorage.getItem("koga-lang");
      if (["en", "pt", "ja"].includes(saved)) setLang(saved);
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  }, [lang]);
  function selectLanguage(value) {
    setLang(value);
    try {
      localStorage.setItem("koga-lang", value);
    } catch {}
  }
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
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const media = window.matchMedia(
      "(max-width: 760px), (any-pointer: coarse)",
    );
    const update = () => {
      setMobile(media.matches);
      change((current) =>
        current === "Draw" ? current : media.matches ? "System" : "ABC",
      );
    };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  function selectMode(next) {
    input.current?.blur();
    if (next === "System") {
      // iOS requires focus during the tap, after readOnly has been removed.
      flushSync(() => change(next));
      input.current.focus();
    } else change(next);
  }
  const [canUndo, setUndo] = useState(false);
  const [failed, warn] = useState(false);
  const [intro, setIntro] = useState(0);
  const [session, restart] = useState(0);
  const greeting = intro < 2;
  useEffect(() => {
    const first = setTimeout(() => setIntro(1), 800);
    const second = setTimeout(() => setIntro(2), 2250);
    return () => {
      clearTimeout(first);
      clearTimeout(second);
    };
  }, [session]);
  // Allocate one canvas sample per design pixel. Preserve an active sketch on resize.
  useEffect(() => {
    if (mode !== "Draw" || ink || canUndo) return;
    const canvas = pad.current;
    const paper = canvas.parentElement;
    const fit = () => {
      const unit = parseFloat(getComputedStyle(paper).getPropertyValue("--px"));
      const width = Math.floor(paper.clientWidth / unit);
      const height = Math.floor(paper.clientHeight / unit);
      if (!width || !height || historyRef.current.length || last.current)
        return;
      canvas.width = width;
      canvas.height = height;
      canvas.style.width = width * unit + "px";
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(paper);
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
    if (typing || greeting) return;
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
    let reply = topics[id][1],
      generated = false;
    warn(false);
    if (id === "unknown" && body) {
      try {
        const history = [...messages, { body, mine: true }]
          .filter((m) => m.body)
          .slice(-9)
          .map((m) => ({ text: m.body, mine: !!m.mine }));
        const result = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ turns: history, lang }),
          signal: AbortSignal.any([
            controller.signal,
            AbortSignal.timeout(21000),
          ]),
        });
        if (!result.ok) throw Error();
        const response = await result.json();
        if (!response.body) throw Error();
        reply = response.body;
        generated = true;
      } catch {
        if (!controller.signal.aborted) warn(true);
      }
    } else await new Promise((done) => setTimeout(done, 520));
    if (controller.signal.aborted) return;
    set((m) => [...m, { id, body: reply, generated }]);
    busy(false);
  }
  function reset() {
    input.current?.blur();
    timer.current?.abort();
    setIntro(0);
    restart((n) => n + 1);
    set([]);
    warn(false);
    busy(false);
    clear();
    edit("");
    change(mobile ? "System" : "ABC");
  }
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      C(now.toTimeString().slice(0, 5));
      const dark = now.getHours() < 6 || now.getHours() >= 18;
      setNight(dark);
      document.documentElement.dataset.theme = dark ? "night" : "day";
    };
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
        <title>KogaChat | Andre Koga</title>
        <link rel="icon" href="/favicon.ico?v=2" />
        <meta name="description" content={t.description} />
      </Head>
      <Skyline night={night} />
      <main className={mode === "Draw" ? "drawing" : ""}>
        <header>
          <img src="/koga-icon.png" alt="" width="32" height="32" /> KogaChat <small>コガチャット</small>
          <div className="app-dock" role="navigation" aria-label={{ en: "Apps", pt: "Aplicativos", ja: "アプリ" }[lang]}>
            {apps.map((app) => (
              <a
                key={app.host}
                href={`https://${app.host}.andrekoga.com/`}
                target="_blank"
                rel="noopener noreferrer"
                title={app[lang]}
                aria-label={app[lang]}
              >
                <img src={`/${app.host}.png`} alt="" width="32" height="32" />
              </a>
            ))}
          </div>
          <aside>
            {time}
            <Icon id="Signal" />
            <Icon id="Battery" />
          </aside>
        </header>
        <div className="room">
          <b>{t.room}</b> <span className="room-label">{t.title}</span>{" "}
          <div className="languages" role="group" aria-label={t.language}>
            {[
              ["en", "EN", "English"],
              ["pt", "PT", "Português"],
              ["ja", "日本語", "日本語"],
            ].map(([code, label, title]) => (
              <button
                type="button"
                key={code}
                lang={code}
                title={title}
                aria-label={title}
                aria-pressed={code === lang}
                onClick={() => selectLanguage(code)}
              >
                {label}
              </button>
            ))}
          </div>
          <button onClick={reset}>{t.reset}</button>
        </div>
        <section ref={log} role="log" aria-label={t.log} tabIndex={0}>
          <div className="event">{t.history}</div>
          {intro >= 1 && (
            <article className="welcome">
              <strong>Koga</strong>
              <div className="avatar">
                <Portrait
                  active={!messages.length}
                  speaking={greeting}
                  cycles={4}
                />
              </div>
              <div>
                <b lang="ja">こんにちは！</b>
                <h1>{t.hello}</h1>
                {t.bio}
              </div>
            </article>
          )}
          {intro >= 2 && (
            <article>
              <strong>Koga</strong>
              {t.ask} <Icon id="Spark" />
            </article>
          )}
          {messages.map(
            ({ body, image, imageWidth, mine, id, generated }, i) => (
              <article className={mine ? "mine" : "reply"} key={i}>
                <strong>{mine ? t.you : "Koga"}</strong>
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
                  {mine || generated ? body : topics[id][1]}
                  {image && (
                    <img
                      style={{ width: "calc(" + imageWidth + " * var(--px))" }}
                      alt={t.image}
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
                    <a
                      className="download"
                      download
                      href="/Andre-Koga-Resume.pdf"
                    >
                      <Icon id="Resume" /> {t.print}
                    </a>
                  )}
                </div>
              </article>
            ),
          )}
          {failed && <div className="event">{t.failure}</div>}
          {(typing || greeting) && <div className="event">{t.typing}</div>}
        </section>
        <nav aria-label={t.suggest}>
          {choices.map((key, i) => (
            <button
              key={key}
              aria-label={topics[key][0]}
              disabled={typing || greeting}
              onClick={() => send(key)}
            >
              <Icon
                id={
                  {
                    apps: "Projects",
                    models: "Spark",
                    tools: "Code",
                    up: "Study",
                    buzz: "Signal",
                    ease: "Spark",
                    insight: "Code",
                    crystal: "Study",
                    symbol: "Code",
                    noic: "Study",
                    projects: "Projects",
                    resume: "Resume",
                    contact: "Contact",
                    school: "Home",
                    jp: "Study",
                    why: "Spark",
                    job: "Work",
                    skills: "Code",
                    ranking: "Code",
                    mini: "Code",
                    leet: "Code",
                  }[key] || "Chat"
                }
              />
              <span className="full">{topics[key][0]}</span>
              <span className="compact">{short[key] || shortLabels[key]}</span>
            </button>
          ))}
        </nav>
        <div className="console">
          <div className="modes">
            {["ABC", "123", "Draw"].map((k) => (
              <button
                key={k}
                aria-label={k === "Draw" ? t.draw : k}
                aria-pressed={mode === k}
                onClick={() => selectMode(k)}
              >
                {k === "Draw" ? (
                  <>
                    <Icon id="Pencil" />
                    <span className="draw-label">{t.draw}</span>
                  </>
                ) : (
                  k
                )}
              </button>
            ))}
            {mobile && (
              <button
                className="system-key"
                aria-pressed={mode === "System"}
                onClick={() => selectMode("System")}
              >
                {t.system}
              </button>
            )}
          </div>
          <div className="compose">
            <div className="paper">
              <textarea
                ref={input}
                readOnly={mobile && mode !== "System"}
                inputMode={mobile && mode !== "System" ? "none" : "text"}
                enterKeyHint="send"
                hidden={mode === "Draw"}
                aria-label={t.message}
                maxLength={280}
                value={draft}
                placeholder={t.askHere}
                onChange={(e) => edit(e.target.value)}
                onKeyDown={(e) => {
                  if (
                    e.key === "Enter" &&
                    !e.nativeEvent.isComposing &&
                    !e.shiftKey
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
                aria-label={t.here}
                onPointerDown={(e) => draw(e, true)}
                onPointerMove={(e) => draw(e, false)}
              />
              {mode === "Draw" && !ink && <em>{t.here}</em>}
              {ink && mode !== "Draw" && <small>{t.attached}</small>}
              {draft && mode === "Draw" && <small>{t.caption}</small>}
            </div>
            <div className="actions">
              <button
                disabled={typing || greeting || (!draft.trim() && !ink)}
                onClick={() => send()}
              >
                {t.send}{" "}
              </button>
              <button
                onClick={() => {
                  if (mode !== "Draw") edit("");
                  if (mode !== "Draw" || ink) clear(mode === "Draw");
                }}
              >
                {t.clear}{" "}
              </button>
            </div>
          </div>
          {mode === "Draw" ? (
            <div className="brushes">
              {["Pencil", "Brush", "Fill", "Eraser"].map((id) => (
                <button
                  key={id}
                  title={t[id]}
                  aria-label={t[id]}
                  aria-pressed={tool === id}
                  onClick={() => P(id)}
                >
                  <Icon id={id} />
                </button>
              ))}
              <button
                title={t.Undo}
                aria-label={t.Undo}
                disabled={!canUndo}
                onClick={restore}
              >
                <Icon id="Undo" />
              </button>
              {["#263447", "#e04c62", "#2665cc", "#078570", "#ed882e"].map(
                (c) => (
                  <button
                    key={c}
                    aria-label={t.ink + " " + c}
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
          ) : mode === "System" ? null : (
            <div className="keys" data-mobile={mobile}>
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
                      {t[k] || k}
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
                    {t[k] || k}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <div className="print">
        <h1>Koga</h1>github.com/andre-koga
        <h2>{t.experience}</h2>
        {topics.resume[1]}
        <h2>{t.selected}</h2>
        {["leet", "ranking", "up", "mini"].map((k) => (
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
