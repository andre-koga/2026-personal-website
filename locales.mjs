import { topics as original } from "./replies.mjs";
const text = {
  room: ["Room A", "Sala A", "ルーム A"],
  title: ["Portfolio chat", "Portfólio", "ポートフォリオ"],
  reset: ["Restart", "Reiniciar", "リセット"],
  log: ["Conversation", "Conversa", "会話"],
  history: [
    "Auto replies · Chat text may go to OpenAI",
    "Chat automático · A OpenAI pode receber o texto",
    "自動返信 · 会話のテキストをOpenAIに送る場合があります",
  ],
  hello: ["Hey, I’m Koga.", "Oi, sou o Koga.", "Kogaです。"],
  bio: [
    "Georgia Tech CS grad and Harumi co-founder.",
    "Sou cofundador da Harumi e fiz Computação na Georgia Tech.",
    "ジョージア工科大学で計算機科学を専攻し、Harumiを共同創業しました。",
  ],
  ask: [
    "Ask me a question or send me a doodle.",
    "Pergunte ou desenhe aqui!",
    "質問やお絵描きを送ってね。",
  ],
  you: ["You", "Você", "あなた"],
  image: ["Your drawing", "Seu desenho", "あなたの絵"],
  print: [
    "Download resume (PDF)",
    "Baixar currículo (PDF)",
    "履歴書をダウンロード (PDF)",
  ],
  failure: [
    "Luna unavailable · Saved reply",
    "Luna indisponível · Resposta pronta",
    "Lunaに接続できないため定型文で返信しました",
  ],
  typing: ["Koga is typing…", "Koga está digitando…", "Kogaが入力中…"],
  suggest: ["Suggested messages", "Sugestões", "質問の候補"],
  system: ["System", "Sistema", "端末入力"],
  draw: ["Draw", "Desenhar", "お絵描き"],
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
    ranking: [
      "Vagas",
      "Ranking de vagas",
      "Na Georgia Tech, criei um modelo que usa palavras-chave para ordenar vagas de acordo com um currículo. Na comparação com uma rede neural, os dois acertaram a primeira opção com a mesma frequência.",
      "Projeto e relatório",
    ],
    apps: [
      "Apps",
      "Apps",
      "O Upwards registra hábitos, o Ease cria sons para alongamentos e o Buzzify faz uma retrospectiva musical. Qual você quer conhecer?",
    ],
    models: [
      "IA e ML",
      "IA e ML",
      "Trabalhei com identificação de idiomas no MiniLang, consulta de dados da SLB no InsightAI e estudo por perguntas no Crystal.",
    ],
    tools: [
      "Código",
      "Ferramentas",
      "O Doushikei ajuda a treinar verbos em japonês. O AnyLeet roda exercícios offline. O Symbolizer analisa edições no VS Code.",
    ],
    up: [
      "Upwards",
      "Upwards",
      "Queria lembrar como foi cada dia. O Upwards reúne sessões cronometradas e anotações, e salva a sequência de cada hábito por dia. Se eu parar hoje, o registro de ontem continua igual.",
    ],
    ease: [
      "Ease",
      "Ease",
      "Criei o Ease para alongamento e meditação. O navegador gera sons ambientes com a Web Audio API. Depois de instalar, dá para usar offline e sem conta.",
    ],
    buzz: [
      "Buzzify",
      "Buzzify",
      "E se desse para fazer uma retrospectiva do Spotify a qualquer hora? Fui o product owner do nosso app Android e trabalhei na integração com a API do Spotify para amigos compararem o que ouviram.",
    ],
    insight: [
      "InsightAI",
      "InsightAI",
      "No projeto para a SLB, fiz o protótipo da interface e desenvolvi o app em Next.js. A ideia era consultar dados em linguagem natural. Usamos FastAPI e Llama no servidor.",
    ],
    crystal: [
      "Crystal",
      "Crystal",
      "No Crystal você explica um conceito com suas palavras. A IA faz perguntas e um grafo mostra as conexões entre os temas. O protótipo ainda está em desenvolvimento.",
    ],
    symbol: [
      "Symbolizer",
      "Symbolizer",
      "Minha extensão do VS Code compara digitação e inserções em bloco. Uma colagem pode parecer uma edição feita por IA, então a estimativa não comprova autoria.",
    ],
    noic: [
      "NOIC",
      "NOIC",
      "No NOIC, uma organização brasileira que prepara alunos para olimpíadas científicas, coordenei dezenas de voluntários. Refiz o site duas vezes, do design ao backend.",
    ],

    projects: [
      "Projetos",
      "O que você criou?",
      "Escolha uma categoria. Tenho apps para o dia a dia, projetos de IA e ferramentas para praticar japonês e programação.",
      "Repositórios",
    ],
    mini: [
      "MiniLang",
      "MiniLang",
      "Quanta computação é necessária para identificar o idioma de uma frase? Minha equipe comparou Naive Bayes, SVM, florestas aleatórias e um transformer. No repositório tem os resultados e um guia em Python.",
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
      "Me formei com honras em Ciência da Computação na Georgia Tech em 2026. Escolhi Inteligência e Mídia e estudei aprendizado de máquina, animação e geração procedural.",
      "Minhas disciplinas",
    ],
    job: [
      "Harumi",
      "Qual é seu papel na Harumi?",
      "Sou cofundador e CTO da Harumi. Ajudamos indústrias a planejar a produção e o estoque. Trabalho no editor e nas ferramentas de colaboração.",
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
    ranking: [
      "求人検索",
      "求人検索",
      "ジョージア工科大学で、履歴書のキーワードを使って求人に順位を付けるモデルを作りました。ニューラルネットワークと比べたところ、正しい求人を1位に選ぶ割合は同じでした。",
      "コードと報告書",
    ],
    apps: [
      "アプリ",
      "アプリ",
      "習慣を記録するUpwards、ストレッチ用の音を作るEase、音楽の履歴をまとめるBuzzifyがあります。",
    ],
    models: [
      "AI・機械学習",
      "AI・機械学習",
      "言語を識別するMiniLang、SLBのデータを調べるInsightAI、質問で学ぶCrystalがあります。",
    ],
    tools: [
      "ツール",
      "ツール",
      "動詞形で日本語を、AnyLeetでプログラミングを練習できます。SymbolizerはVS Codeでの編集を分析します。",
    ],
    up: [
      "Upwards",
      "Upwards",
      "その日何をしたかを振り返るためにUpwardsを作りました。作業時間と日記を並べ、連続記録を日ごとに保存するので、今日休んでも昨日の記録は変わりません。",
    ],
    ease: [
      "Ease",
      "Ease",
      "Easeはストレッチと瞑想のアプリです。Web Audio APIで環境音を作ります。インストール後はアカウント不要でオフラインでも使えます。",
    ],
    buzz: [
      "Buzzify",
      "Buzzify",
      "好きなときにSpotifyの再生履歴を友達と比べられるAndroidアプリです。チームのプロダクトオーナーとしてSpotify APIの連携を担当しました。",
    ],
    insight: [
      "InsightAI",
      "InsightAI",
      "SLB向けのプロジェクトで画面の試作とNext.jsアプリの開発を担当しました。自然な言葉でデータについて質問できる仕組みにFastAPIとLlamaを使いました。",
    ],
    crystal: [
      "Crystal",
      "Crystal",
      "Crystalは自分の言葉で概念を説明するとAIが質問を返す学習ツールです。テーマのつながりをグラフで表示します。現在試作中です。",
    ],
    symbol: [
      "Symbolizer",
      "Symbolizer",
      "VS Codeの拡張機能で入力と一括編集を集計します。貼り付けもAIによる編集に見える場合があり、作者を特定することはできません。",
    ],
    noic: [
      "NOIC",
      "NOIC",
      "ブラジルで科学オリンピックの準備を支援するNOICで、数十人のボランティアをまとめました。デザインからサーバー側までサイトを二度作り直しました。",
    ],

    projects: [
      "作品",
      "何を作ったの？",
      "日常で使うアプリ、AIや機械学習の作品、日本語やプログラミングを練習するツールがあります。",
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
      "2026年にジョージア工科大学の計算機科学科を優等で卒業しました。知能とメディアを選び、機械学習、アニメーション、自動生成を学びました。",
      "履修科目",
    ],
    job: [
      "Harumi",
      "Harumiでの仕事は？",
      "Harumiの共同創業者兼CTOです。製造業の生産計画と在庫管理を支援しています。エディタと共同作業の機能を担当しています。",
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
