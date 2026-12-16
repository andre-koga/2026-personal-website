import { topics as original } from "./replies.mjs";
const text = {
  room: ["Room A", "Sala A", "ルーム A"],
  title: ["Portfolio chat", "Portfólio", "ポートフォリオ"],
  reset: ["Restart", "Reiniciar", "リセット"],
  log: ["Conversation", "Conversa", "会話"],
  event: [
    "Koga joined the room · Automated replies",
    "Koga entrou na sala · Respostas automáticas",
    "Kogaが入室しました · 自動返信",
  ],
  history: [
    "Text history sent to OpenAI",
    "Histórico enviado à OpenAI",
    "会話をOpenAIに送信します",
  ],
  hello: ["Hey, I’m Koga.", "Oi, sou o Koga.", "Kogaです。"],
  bio: [
    "Georgia Tech CS grad and Harumi co-founder.",
    "Me formei em Ciência da Computação na Georgia Tech e sou cofundador da Harumi.",
    "ジョージア工科大学で計算機科学を専攻し、Harumiを共同創業しました。",
  ],
  ask: [
    "Ask me a question or send me a doodle.",
    "Faça uma pergunta ou mande um desenho.",
    "質問やお絵描きを送ってね。",
  ],
  you: ["You", "Você", "あなた"],
  image: ["Your drawing", "Seu desenho", "あなたの絵"],
  print: ["Print / Save PDF", "Imprimir / Salvar PDF", "印刷 / PDF保存"],
  failure: [
    "Luna unavailable · Saved reply",
    "Luna indisponível · Resposta pronta",
    "Lunaに接続できないため定型文で返信しました",
  ],
  typing: ["Koga is typing…", "Koga está digitando…", "Kogaが入力中…"],
  suggest: ["Suggested messages", "Sugestões", "質問の候補"],
  draw: ["Draw", "Desenhar", "お絵描き"],
  enable: ["Try Luna", "Usar Luna", "Lunaを試す"],
  on: ["Luna on", "Luna ativa", "Luna使用中"],
  privacy: [
    "Switching modes clears the chat. AI mode sends text to OpenAI.",
    "Trocar de modo limpa a conversa. O modo IA envia texto à OpenAI.",
    "モードを変更すると会話が消えます。AIモードではテキストをOpenAIに送信します。",
  ],
  confirm: [
    "Start a new chat with GPT-6 Luna? Text goes to OpenAI. Drawings stay on this device.",
    "Iniciar outra conversa com GPT-6 Luna? O texto será enviado à OpenAI. Os desenhos ficam neste dispositivo.",
    "GPT-6 Lunaと新しい会話を始めますか？テキストはOpenAIに送信され、絵は端末に残ります。",
  ],
  local: ["Local chat only", "Conversa local", "ローカルのみ"],
  message: ["Message Koga", "Mensagem para Koga", "Kogaにメッセージ"],
  askHere: ["Ask me anything…", "Pergunte à vontade…", "質問をどうぞ…"],
  here: ["Draw here…", "Desenhe aqui…", "ここに描いてね…"],
  attached: ["Drawing attached", "Desenho anexado", "絵を添付しました"],
  caption: ["Text attached", "Texto anexado", "テキスト付き"],
  send: ["Send", "Enviar", "送信"],
  clear: ["Clear", "Limpar", "クリア"],
  Pencil: ["Pencil", "Lápis", "鉛筆"],
  Brush: ["Brush", "Pincel", "筆"],
  Fill: ["Fill", "Preencher", "塗りつぶし"],
  Eraser: ["Eraser", "Borracha", "消しゴム"],
  Undo: ["Undo", "Desfazer", "元に戻す"],
  ink: ["Ink", "Cor", "色"],
  space: ["space", "espaço", "空白"],
  Del: ["Del", "Apag", "削除"],
  experience: [
    "Experience & education",
    "Experiência e formação",
    "経歴・学歴",
  ],
  selected: ["Selected projects", "Projetos em destaque", "主な作品"],
  language: ["Language", "Idioma", "言語"],
  description: [
    "Koga’s computer science portfolio, projects and resume.",
    "Portfólio, projetos e currículo do Koga.",
    "Kogaのポートフォリオ、作品、履歴書。",
  ],
};
const translations = {
  pt: {
    projects: [
      "Projetos",
      "O que você criou?",
      "Criei o MiniLang para comparar modelos de identificação de idiomas, o Doushikei para praticar japonês e o AnyLeet para programar offline. Qual deles te interessa?",
      "Repositórios",
    ],
    mini: [
      "MiniLang",
      "MiniLang",
      "Quanta computação é necessária para identificar o idioma de uma frase? Comparei Naive Bayes, SVM, florestas aleatórias e um transformer. No repositório tem os resultados e um guia em Python.",
      "MiniLang no GitHub",
    ],
    jp: [
      "Verbos",
      "Doushikei",
      "Criei o 動詞形 com Next.js e Tailwind para praticar verbos em japonês. Ele converte romaji em japonês e permite treinar as formas polida, simples, negativa e causativa.",
      "Código do Doushikei",
    ],
    leet: [
      "AnyLeet",
      "AnyLeet",
      "Queria praticar programação sem internet. Com o AnyLeet você escolhe um problema, escreve a solução e roda os testes no próprio navegador.",
      "Código do AnyLeet",
    ],
    resume: [
      "Currículo",
      "Posso ver seu currículo?",
      "Sou CTO e cofundador da Harumi. Me formei com honras em Ciência da Computação na Georgia Tech, onde também participei da diretoria do Big Data Big Impact.",
      "Disciplinas",
    ],
    school: [
      "Estudos",
      "Onde você estudou?",
      "Me formei com honras em Ciência da Computação na Georgia Tech. No primeiro ano, fiz parte da diretoria do Big Data Big Impact. Go Jackets!",
      "Minhas disciplinas",
    ],
    job: [
      "Harumi",
      "Qual é seu papel na Harumi?",
      "Sou cofundador e CTO da Harumi. Se quiser saber mais sobre o que estamos criando ou conversar sobre parcerias, me chame no LinkedIn.",
    ],
    skills: [
      "Stack",
      "Que tecnologias você usa?",
      "Já usei Next.js e Tailwind na web e Python para comparar modelos clássicos de aprendizado de máquina com transformers. Quer ver o código?",
    ],
    why: [
      "Por quê?",
      "Por que computação?",
      "Adoro criar coisas. Com um computador já consigo testar uma ideia. Tenho interesse em novos caminhos para a IA e em design de jogos.",
    ],
    contact: [
      "Contato",
      "Como falar com você?",
      "Não recebo as mensagens deste chat. Me chame no LinkedIn ou veja meu código no GitHub.",
    ],
    about: [
      "Sobre",
      "Fale sobre você",
      "Oi! Sou o Koga, ou 古賀寛志. Estudei Ciência da Computação na Georgia Tech e cofundei a Harumi. Gosto de entender como as máquinas aprendem e como os jogos são criados.",
    ],
    draw: [
      "",
      "",
      "Valeu pelo desenho! Quer testar outra cor ou conhecer meus projetos?",
    ],
    thanks: ["", "", "Por nada! Quer ver o código ou entrar em contato?"],
    unknown: [
      "",
      "",
      "Ainda não tenho uma resposta para isso. Pergunte sobre meu trabalho, estudos, projetos ou interesses.",
    ],
  },
  ja: {
    projects: [
      "作品",
      "何を作ったの？",
      "言語を判別するMiniLang、日本語の動詞を練習する動詞形、オフラインでプログラミングを練習するAnyLeetを作りました。どれが気になりますか？",
      "リポジトリ一覧",
    ],
    mini: [
      "MiniLang",
      "MiniLang",
      "文章の言語を判別するため、ナイーブベイズ、SVM、ランダムフォレスト、Transformerを比較しました。実験結果とPythonでの実行手順も公開しています。",
      "GitHubで見る",
    ],
    jp: [
      "動詞形",
      "動詞形",
      "動詞形は日本語の動詞の活用を練習するアプリです。ローマ字入力を日本語に変換できます。Next.jsとTailwindで作りました。",
      "動詞形のコード",
    ],
    leet: [
      "AnyLeet",
      "AnyLeet",
      "ネットがなくてもプログラミングを練習できるように、問題選びから解答、テストまでブラウザで完結するAnyLeetを作りました。",
      "AnyLeetのコード",
    ],
    resume: [
      "履歴書",
      "履歴書を見せて",
      "Harumiの共同創業者兼CTOです。ジョージア工科大学で計算機科学を専攻し、優等で卒業しました。在学中はBig Data Big Impactの運営にも参加しました。",
      "履修科目",
    ],
    school: [
      "学歴",
      "どこで勉強したの？",
      "ジョージア工科大学で計算機科学を学び、優等で卒業しました。1年生のときはBig Data Big Impactの運営メンバーでした。",
      "履修科目",
    ],
    job: [
      "Harumi",
      "Harumiでの仕事は？",
      "Harumiの共同創業者兼CTOです。開発内容や協業についてはLinkedInでご連絡ください。",
    ],
    skills: [
      "技術",
      "使っている技術は？",
      "ウェブ開発ではNext.jsとTailwindを使いました。機械学習ではPythonを使って従来のモデルとTransformerを比較しました。コードを見てみますか？",
    ],
    why: [
      "興味",
      "なぜ計算機科学？",
      "ものづくりが好きで、パソコンがあればアイデアを試せるところに魅力を感じます。新しいAIの手法やゲームデザインにも興味があります。",
    ],
    contact: [
      "連絡",
      "連絡方法は？",
      "このチャットの内容は本人には届きません。ご連絡はLinkedInへ。コードはGitHubで公開しています。",
    ],
    about: [
      "自己紹介",
      "自己紹介して",
      "古賀寛志です。Kogaと呼んでください。ジョージア工科大学で計算機科学を学び、Harumiを共同創業しました。機械学習やゲームデザインに興味があります。",
    ],
    draw: [
      "",
      "",
      "絵をありがとう！別の色を試したり、作品について聞いたりしてみてね。",
    ],
    thanks: ["", "", "どういたしまして！コードや連絡先も見てみますか？"],
    unknown: [
      "",
      "",
      "まだその質問には答えられません。仕事や学校、作品、趣味について聞いてみてください。",
    ],
  },
};
export function locale(lang) {
  const index = ["en", "pt", "ja"].indexOf(lang);
  const ui = Object.fromEntries(
    Object.entries(text).map(([key, values]) => [key, values[index]]),
  );
  const topics = {},
    short = {};
  for (const [id, base] of Object.entries(original)) {
    const row = translations[lang]?.[id];
    short[id] = row?.[0];
    topics[id] = row
      ? [
          row[1],
          row[2],
          base[2],
          row[3] ? { [row[3]]: Object.values(base[3])[0] } : base[3],
        ]
      : base;
  }
  return { ui, topics, short };
}
