const github = "https://github.com/andre-koga",
  course = github + "/blob/main/coursework.md";
export const topics = {
  projects: [
    "What have you built?",
    "I built MiniLang to compare language detectors, Doushikei for Japanese practice, and AnyLeet for offline coding. Which one should we dig into?",
    ["mini", "jp", "leet"],
    { "All repositories": github + "?tab=repositories" },
  ],
  mini: [
    "MiniLang",
    "How much machinery does it take to tell which language a sentence is in? I compared Naive Bayes, SVM, random forests and a transformer. The repo includes the benchmarks and a Python quickstart.",
    ["skills", "jp", "projects"],
    { "MiniLang on GitHub": github + "/minilang" },
  ],
  jp: [
    "Doushikei",
    "動詞形 is my Japanese verb trainer. Type in romaji and it converts your answer into Japanese. You can practice polite, plain, negative and even causative forms. I built it with Next.js and Tailwind.",
    ["leet", "mini", "projects"],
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
    "Here’s the short version. I’m CTO and co-founder at Harumi. I graduated with honors in computer science from Georgia Tech, where I also served on the Big Data Big Impact board.",
    ["job", "school", "skills"],
    { Coursework: course },
  ],
  school: [
    "Where did you study?",
    "I earned my BS in Computer Science with honors at Georgia Tech. In my first year, I was a board member at Big Data Big Impact. Go Jackets!",
    ["why", "projects", "job"],
    { "My coursework": course },
  ],
  job: [
    "What do you do at Harumi?",
    "I’m a co-founder and CTO at Harumi. For questions about what we’re building or working together, the best place to reach me is LinkedIn.",
    ["contact", "projects", "resume"],
    { LinkedIn: "https://www.linkedin.com/in/andrehkoga/" },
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
    .replace(/[\u0300-\u036f]/g, "").normalize("NFC");
  if (
    ["mini", "jp", "leet"].includes(prev) &&
    /^(mais|codigo|link|detalhes|もっと|詳しく|コード)/.test(q)
  )
    return prev;
  if (prev === "projects") {
    if (/primeir|一つ目/.test(q)) return "mini";
    if (/segund|二つ目/.test(q)) return "jp";
    if (/terceir|三つ目/.test(q)) return "leet";
  }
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
  if (prev === "projects") {
    if (/^(first|1|one)\b/.test(q)) return "mini";
    if (/^(second|2|two)\b/.test(q)) return "jp";
    if (/^(third|3|three|last)\b/.test(q)) return "leet";
  }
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
