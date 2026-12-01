import { CatalogWord, WordCategory, wordCatalog } from "./wordCatalog";

export type LocalizedText = { en: string; pt: string };

export type WordEntry = {
  term: string;
  phonetic: string;
  category: WordCategory;
  difficulty: "Beginner" | "Intermediate";
  definition: LocalizedText;
  example: LocalizedText;
  relatedTerms: string[];
};

export const dailyWords: WordEntry[] = [
  {
    term: "API",
    phonetic: "/ˌeɪ.piˈaɪ/",
    category: "Back-end",
    difficulty: "Beginner",
    definition: { en: "A set of rules that allows programs to communicate with each other.", pt: "Um conjunto de regras que permite que programas se comuniquem entre si." },
    example: { en: "The weather app uses a public API to fetch forecast data.", pt: "O aplicativo de clima usa uma API pública para buscar dados de previsão." },
    relatedTerms: ["Endpoint", "Backend", "Devops"],
  },
  {
    term: "Endpoint",
    phonetic: "/ˈend.pɔɪnt/",
    category: "Back-end",
    difficulty: "Beginner",
    definition: { en: "A specific URL where an API receives or returns data.", pt: "Uma URL específica onde uma API recebe ou retorna dados." },
    example: { en: "The client sends a request to the users endpoint.", pt: "O cliente envia uma requisição para o endpoint de usuários." },
    relatedTerms: ["API", "Backend", "Database"],
  },
  {
    term: "Backend",
    phonetic: "/ˈbæk.end/",
    category: "Back-end",
    difficulty: "Beginner",
    definition: { en: "The part of an application that runs on the server.", pt: "A parte de uma aplicação que é executada no servidor." },
    example: { en: "The backend validates the user before saving the form.", pt: "O back-end valida o usuário antes de salvar o formulário." },
    relatedTerms: ["API", "Endpoint", "Database"],
  },
  {
    term: "DevOps",
    phonetic: "/dɪvˈɒps/",
    category: "DevOps",
    difficulty: "Intermediate",
    definition: { en: "A set of practices that brings development and operations teams together.", pt: "Um conjunto de práticas que aproxima as equipes de desenvolvimento e operações." },
    example: { en: "DevOps helps teams deploy software more reliably.", pt: "DevOps ajuda as equipes a publicar software com mais confiabilidade." },
    relatedTerms: ["Backend", "API", "Frontend"],
  },
  {
    term: "Database",
    phonetic: "/ˈdeɪ.tə.beɪs/",
    category: "Back-end",
    difficulty: "Intermediate",
    definition: { en: "An organized collection of data that an application can read and update.", pt: "Uma coleção organizada de dados que uma aplicação pode consultar e atualizar." },
    example: { en: "The service stores account data in a database.", pt: "O serviço armazena os dados da conta em um banco de dados." },
    relatedTerms: ["Backend", "Endpoint", "API"],
  },
  {
    term: "Frontend",
    phonetic: "/ˈfrʌnt.end/",
    category: "Front-end",
    difficulty: "Beginner",
    definition: { en: "The part of an application that users see and interact with.", pt: "A parte de uma aplicação que os usuários veem e utilizam." },
    example: { en: "The frontend displays the data returned by the API.", pt: "O front-end exibe os dados retornados pela API." },
    relatedTerms: ["API", "Backend", "DevOps"],
  },
];

export function getDailyWord(date = new Date()): WordEntry {
  const dayInMilliseconds = 24 * 60 * 60 * 1000;
  const currentDay = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const firstDayOfYear = Date.UTC(date.getFullYear(), 0, 1);
  const dayOfYear = Math.floor((currentDay - firstDayOfYear) / dayInMilliseconds);
  const catalogWord = wordCatalog[dayOfYear % wordCatalog.length];
  return getWordByTerm(catalogWord.term);
}

export function getWordByTerm(term?: string): WordEntry {
  const normalizedTerm = term?.toLowerCase();
  const detailedWord = dailyWords.find((word) => word.term.toLowerCase() === normalizedTerm);
  if (detailedWord) return detailedWord;

  const catalogWord = wordCatalog.find((word) => word.term.toLowerCase() === normalizedTerm);
  return catalogWord ? createWordEntry(catalogWord) : getWordByTerm(wordCatalog[0].term);
}

function createWordEntry(catalogWord: CatalogWord): WordEntry {
  const relatedTerms = wordCatalog.filter((word) => word.category === catalogWord.category && word.term !== catalogWord.term).slice(0, 3).map((word) => word.term);
  const knownContent: Record<string, { definition: LocalizedText; example: LocalizedText }> = {
    "API": {
      definition: { en: "A documented interface that lets one software system request data or actions from another.", pt: "Uma interface documentada que permite a um sistema solicitar dados ou ações de outro." },
      example: { en: "The mobile app calls the payment API to create a new charge.", pt: "O aplicativo chama a API de pagamentos para criar uma nova cobrança." },
    },
    "Endpoint": {
      definition: { en: "A specific address in an API where a client can send a request.", pt: "Um endereço específico de uma API para o qual um cliente pode enviar uma requisição." },
      example: { en: "The client sends a GET request to the /users endpoint.", pt: "O cliente envia uma requisição GET para o endpoint /users." },
    },
    "Backend": {
      definition: { en: "The server side of an application, where data and business rules are handled.", pt: "A parte de uma aplicação executada no servidor, onde os dados e as regras de negócio são processados." },
      example: { en: "The backend checks the submitted password before creating a session.", pt: "O back-end verifica a senha enviada antes de criar uma sessão." },
    },
    "DevOps": {
      definition: { en: "Practices and tools that connect software development with deployment and operations.", pt: "Práticas e ferramentas que conectam o desenvolvimento de software à implantação e à operação." },
      example: { en: "The DevOps team automated the release pipeline.", pt: "A equipe de DevOps automatizou o fluxo de publicação." },
    },
    "Database": {
      definition: { en: "An organized system for storing, finding, and updating application data.", pt: "Um sistema organizado para armazenar, localizar e atualizar dados de uma aplicação." },
      example: { en: "The service saves each new order in the database.", pt: "O serviço salva cada novo pedido no banco de dados." },
    },
    "Frontend": {
      definition: { en: "The part of an application that runs in the user's interface and responds to interaction.", pt: "A parte de uma aplicação que aparece na interface e responde às interações da pessoa usuária." },
      example: { en: "The frontend shows a confirmation message after the form is submitted.", pt: "O front-end mostra uma mensagem de confirmação depois que o formulário é enviado." },
    },
  };
  const content = knownContent[catalogWord.term] ?? {
    definition: {
      en: `In software development, “${catalogWord.term}” refers to a term used in the field of ${catalogWord.category}.`,
      pt: `Em desenvolvimento de software, “${catalogWord.term}” é um termo usado na área de ${catalogWord.category}.`,
    },
    example: {
      en: `The team discussed ${catalogWord.term} while working on the project.`,
      pt: `A equipe conversou sobre ${catalogWord.term} durante o trabalho no projeto.`,
    },
  };
  return {
    ...catalogWord,
    definition: content.definition,
    example: content.example,
    relatedTerms,
  };
}
