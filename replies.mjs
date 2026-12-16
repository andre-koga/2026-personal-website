const github = "https://github.com/andre-koga",
  course = github + "/blob/main/coursework.md";
export const topics = {
  apps: [
    "Apps",
    "Upwards tracks habits, Ease generates sound for stretching, and Buzzify turns listening history into a recap. Which one sounds interesting?",
    ["up", "ease", "buzz"],
  ],
  models: [
    "AI & ML",
    "I’ve worked on language detection with MiniLang, a data assistant for SLB with InsightAI, and a study tool called Crystal.",
    ["mini", "insight", "crystal"],
  ],
  tools: [
    "Tools",
    "Doushikei drills Japanese verbs. AnyLeet runs coding exercises offline. Symbolizer looks at how code gets written in VS Code.",
    ["jp", "leet", "symbol"],
  ],
  up: [
    "Upwards",
    "I wanted a record of what happened on a particular day. Upwards puts timed sessions next to journal notes and saves each day’s streak, so a missed habit today won’t change yesterday’s record.",
    ["ease", "buzz", "projects"],
    { GitHub: "https://github.com/andre-koga/upwards" },
  ],
  ease: [
    "Ease",
    "I built Ease for stretching and meditation. It generates ambient sound in your browser with the Web Audio API. Install it once and you can use it offline without an account.",
    ["up", "buzz", "projects"],
    { GitHub: "https://github.com/andre-koga/stretch" },
  ],
  buzz: [
    "Buzzify",
    "What if you could make a Spotify recap whenever you wanted? I was the product owner on our Android team and worked on the Spotify API so friends could compare listening histories.",
    ["insight", "up", "projects"],
    { GitHub: "https://github.com/andre-koga/buzzify" },
  ],
  insight: [
    "InsightAI",
    "On our project for SLB, I prototyped the interface and built the Next.js app. People could ask questions about data in plain language. Our team used FastAPI and Llama behind the scenes.",
    ["crystal", "mini", "projects"],
    { GitHub: "https://github.com/andre-koga/insightai" },
  ],
  crystal: [
    "Crystal",
    "In Crystal you explain a concept in your own words. The AI asks follow-up questions, and a graph shows how your topics connect. I’m still building the prototype.",
    ["insight", "mini", "projects"],
    { GitHub: "https://github.com/andre-koga/crystal" },
  ],
  symbol: [
    "Symbolizer",
    "My VS Code extension measures typing and bulk edits. It estimates which changes look like typing from their size and timing. A paste can look like an AI edit, so it can’t prove authorship.",
    ["leet", "jp", "projects"],
    { GitHub: "https://github.com/andre-koga/symbolize" },
  ],
  noic: [
    "NOIC",
    "At NOIC, a Brazilian nonprofit that helps students prepare for science olympiads, I led dozens of volunteers. I redesigned and rebuilt the site twice, from the interface to the backend.",
    ["job", "insight", "resume"],
    { NOIC: "https://noic.com.br" },
  ],

  projects: [
    "What have you built?",
    "I’ve built apps for everyday routines, AI projects for learning and data, and tools for practicing Japanese and coding.",
    ["apps", "models", "tools"],
    { "All repositories": github + "?tab=repositories" },
  ],
  ranking: [
    "Job matching",
    "I built a keyword model to rank job openings against a resume. We tested it against a neural model at Georgia Tech. Both picked the right job first equally often.",
    ["mini", "leet", "resume"],
    { "Project and report": github + "/job-matching" },
  ],
  mini: [
    "MiniLang",
    "How much machinery does it take to tell which language a sentence is in? My team compared Naive Bayes, SVM, random forests and a transformer. The repo includes the benchmarks and a Python quickstart.",
    ["ranking", "crystal", "projects"],
    { "MiniLang on GitHub": github + "/minilang" },
  ],
  jp: [
    "Doushikei",
    "動詞形 is my Japanese verb trainer. Type in romaji and it converts your answer into Japanese. You can practice polite, plain, negative and even causative forms. I built it with Next.js and Tailwind.",
    ["leet", "symbol", "projects"],
    { "Verb trainer source": github + "/japanese-verb-conjugator" },
  ],
  leet: [
    "AnyLeet",
    "I wanted the whole coding practice loop to work offline. In AnyLeet you can pick a problem, write a solution and run tests locally in the browser.",
    ["skills", "mini", "projects"],
    { "AnyLeet source": github + "/leetcode-anywhere" },
  ],
  resume: [
    "Can I see your resume?",
    "Here’s the short version. I’m CTO and co-founder at Harumi and a 2026 Georgia Tech CS graduate. My one-page resume covers my work at Harumi, the SLB project, NOIC and four software projects.",
    ["job", "ranking", "leet"],
    { Coursework: course },
  ],
  school: [
    "Where did you study?",
    "I graduated from Georgia Tech in 2026 with honors in CS. My two threads were Intelligence and Media, so I got to study machine learning alongside computer animation and procedural generation.",
    ["why", "projects", "job"],
    { "My coursework": course },
  ],
  job: [
    "What do you do at Harumi?",
    "I’m Harumi’s co-founder and CTO. We help manufacturers plan production and inventory. My work includes the editor and collaboration tools that teams use to plan together.",
    ["noic", "insight", "contact"],
    { Harumi: "https://harumi.io" },
  ],
  skills: [
    "What’s your stack?",
    "For web development I’ve used Next.js and Tailwind. For machine learning I’ve used Python to compare classical models with transformers. Want a code example?",
    ["mini", "jp", "leet"],
  ],
  why: [
    "Why CS?",
    "I love making things, and software lets me try out an idea with just a computer. Lately I’ve been interested in alternatives to current AI methods and in video game design.",
    ["mini", "projects", "school"],
  ],
  contact: [
    "How can I reach you?",
    "I won’t receive your messages here. Send me a note on LinkedIn or find my code on GitHub.",
    ["resume", "projects", "job"],
    { LinkedIn: "https://www.linkedin.com/in/andrehkoga/", GitHub: github },
  ],
  about: [
    "Tell me about yourself",
    "Hi! I’m Koga, or 古賀寛志. I studied computer science at Georgia Tech and co-founded Harumi. I like exploring how machines learn and how games are designed.",
    ["why", "school", "job"],
  ],
  draw: [
    "",
    "Thanks for the doodle! Want to try another color or ask me about my projects?",
    ["why", "projects", "about"],
  ],
  thanks: [
    "",
    "Anytime! Want to see some code or keep in touch?",
    ["projects", "contact", "resume"],
  ],
  unknown: [
    "",
    "I don’t have an answer for that one yet. Try asking about my work, school, projects or hobbies.",
    ["job", "school", "projects"],
  ],
};
export function match(input, prev) {
  let q = input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .normalize("NFC");
  for (const [id, re] of Object.entries({
    ranking:
      /job[ -]matching|job ranking|tf-?idf|sbert|vagas|求人|職種マッチング/,
    up: /upwards|habit|streak|diario|習慣|日記/,
    buzz: /buzzify|spotify|listening recap/,
    ease: /\bease\b|stretch|medita|alongamento|瞑想|ストレッチ/,
    symbol: /symboliz|vscode|vs code|telemetry/,
    insight: /insight\s?ai|\bslb\b/,
    noic: /noic|olympiad|olimpiada|volunteer|voluntario|ボランティア/,
    crystal: /crystal|knowledge graph/,
    models: /^(ai & ml|ia e ml|ai・機械学習)|ai projects|projetos de ia/,
    tools: /^(tools|ferramentas|ツール)$/,
    apps: /^apps$|^アプリ$/,
  }))
    if (re.test(q)) return id;
  if (["apps", "models", "tools", "projects"].includes(prev)) {
    const options = topics[prev][2];
    if (/primeir|一つ目|^(first|1|one)\b/.test(q)) return options[0];
    if (/segund|二つ目|^(second|2|two)\b/.test(q)) return options[1];
    if (/terceir|三つ目|^(third|3|three|last)\b/.test(q)) return options[2];
  }
  if (
    topics[prev]?.[3] &&
    /^(link|repo|source|code|demo|codigo|コード|リンク)[?!. ]*$/.test(q)
  )
    return prev;
  for (const [id, re] of Object.entries({
    resume: /curriculo|履歴書/,
    contact: /contato|falar com|連絡|メール/,
    jp: /japones|日本語|動詞形/,
    mini: /aprendizado|機械学習|言語判別/,
    school: /estud|faculdade|formacao|学校|学歴|大学|勉強/,
    job: /trabalh|empresa|cargo|仕事|職歴|会社/,
    skills: /tecnologia|linguagen|ferramenta|技術|言語/,
    why: /por que|jogos|interess|趣味|ゲーム|なぜ|興味/,
    projects: /projeto|criou|codigo|desenvolv|作品|作った|プロジェクト|開発/,
    thanks: /obrigad|valeu|ありがとう/,
    about: /quem|sobre voce|nome|こんにちは|自己紹介|名前|誰|はじめまして/,
  }))
    if (re.test(q)) return id;
  if (
    /\b(link|repo|source|code|demo|more|details|it|that)\b/.test(q) &&
    ["mini", "leet", "jp"].includes(prev) &&
    !/(project|contact|resume|harumi|anyleet|mini|doushi|stack|skill|other|else)/.test(
      q,
    )
  )
    return prev;
  for (let [id, re] of Object.entries({
    resume: /resume|\bcv\b|pdf|履歴/,
    contact:
      /contact|reach|linkedin|e-?mail|hire|touch|github profile|connect|social|collab|message you/,
    mini: /minilang|mini.lang|detect|transformer|\b(ai|ml|svm)\b|machine learning|benchmarks?/,
    jp: /japan|doushi|verb|romaji|日本|動詞/,
    leet: /leet|offline|coding practice/,
    school:
      /school|college|univers|degree|study|studied|education|georgia|course|graduate|\bgt\b/,
    job: /harumi|founder|cto|job|career|experience|company|work at|do for (a )?living|where.*work/,
    skills:
      /skills?|stack|languages?|tools|framework|python|technolog|programming/,
    why: /why|interest|hobb|games?|free time|passion|fun/,
    projects:
      /projects?|built|build|made|github|repo|portfolio|work|code|apps?|show me|develop/,
    thanks: /thanks?|thank you|bye|cool|nice|awesome/,
    about:
      /about|who|name|yourself|what do you do|\b(hey|hi|hello|oi|yo|ola)\b|こんにちは/,
  }))
    if (re.test(q)) return id;
  return "unknown";
}
