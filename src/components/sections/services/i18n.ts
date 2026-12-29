export type Lang = "pt" | "en";
export type ServiceId = "systems" | "sites" | "apis";

export type Service = {
  id: ServiceId;
  piece: 1 | 2 | 3;
  label: string;
  headline: string;
  today: string;
  after: string;
  /** Exemplos ilustrativos do antes e depois, mostrados no celular e tablet. */
  before: string[];
  gains: string[];
  chips: string[];
  proof: {
    project: string;
    link: string;
    text: string;
  };
  cta: { label: string; message: string };
  pieceLabel: { outside: string; inside: string };
};

export type ServicesCopy = {
  eyebrow: string;
  title: string;
  description: string;
  ui: {
    today: string;
    after: string;
    proof: string;
    showInside: string;
    showOutside: string;
    lensHint: string;
    lensLabel: string;
  };
  services: Service[];
  closing: {
    text: string;
    cta: string;
    message: string;
    response: string;
  };
};

export const servicesCopy: Record<Lang, ServicesCopy> = {
  pt: {
    eyebrow: "O que posso desenvolver",
    title: "Tecnologia aplicada ao que seu negócio precisa.",
    description:
      "Cada projeto começa com um gargalo real ou uma oportunidade. A solução nasce da sua operação e de quem vai usá-la no dia a dia.",
    ui: {
      today: "Hoje",
      after: "Como fica",
      proof: "Já fiz",
      showInside: "Ver por dentro",
      showOutside: "Ver resultado",
      lensHint: "Passe o mouse para ver por dentro",
      lensLabel: "por dentro",
    },
    services: [
      {
        id: "systems",
        piece: 1,
        label: "01 · Sistemas web personalizados",
        headline:
          "Desenvolvo sistemas que acompanham a operação do seu negócio.",
        today:
          "A operação vive em planilhas, WhatsApp e na memória de quem trabalha.",
        after:
          "Tudo centralizado em um único painel, com perfis de acesso e dados atualizados em tempo real.",
        before: [
          "Planilha “controle_final_v3”",
          "“Vocês viram meu pedido?”",
          "“Quem ficou de cobrar?”",
        ],
        gains: [
          "Pedidos e clientes num só painel",
          "Cada pessoa vê o que precisa",
          "Pendência sempre com responsável",
        ],
        chips: [
          "Painéis administrativos",
          "Sistemas de gestão",
          "Vários perfis de acesso",
          "Cadastros e acompanhamento",
        ],
        proof: {
          project: "Jardim di Berlim",
          link: "/projetos/jardim-di-berlim",
          text: "corretores, administração e investidores no mesmo sistema, com mapa de 171 lotes.",
        },
        cta: {
          label: "Conversar sobre sistemas",
          message:
            "Olá, Marcos! Vi seu portfólio e quero conversar sobre um sistema web para o meu negócio.",
        },
        pieceLabel: {
          outside:
            "Comparação: planilha e mensagens soltas viram um quadro com os pedidos do dia",
          inside:
            "Esquema técnico do painel: perfis de acesso e relações entre as informações do sistema",
        },
      },
      {
        id: "sites",
        piece: 2,
        label: "02 · Sites e landing pages",
        headline:
          "Garanto uma presença digital que transmite confiança e gera oportunidades.",
        today: "O cliente busca seu nome e encontra um site antigo, ou nada.",
        after:
          "Uma página rápida, clara e responsiva que posiciona sua marca e transforma visitas em contatos.",
        before: [
          "Site desatualizado",
          "Difícil de ler no celular",
          "Cliente não acha como falar com você",
        ],
        gains: [
          "Abre rápido em qualquer tela",
          "Mostra com clareza o que você faz",
          "WhatsApp a um toque",
        ],
        chips: [
          "Sites institucionais",
          "Landing pages",
          "Portais de conteúdo",
          "Páginas de produtos e serviços",
        ],
        proof: {
          project: "Midas",
          link: "/projetos/midas-desenvolvimento",
          text: "site institucional de alto padrão, entregue em 30 dias.",
        },
        cta: {
          label: "Conversar sobre meu site",
          message:
            "Olá, Marcos! Vi seu portfólio e quero conversar sobre um site ou landing page.",
        },
        pieceLabel: {
          outside: "Comparação: um site antigo, ilegível no celular, ao lado do site novo",
          inside:
            "Esquema técnico da página: seções, carregamento, SEO e blocos editáveis",
        },
      },
      {
        id: "apis",
        piece: 3,
        label: "03 · APIs e integrações",
        headline:
          "Você recebe sistemas conectados. Processos mais organizados.",
        today: "Alguém copia dados de um sistema para outro todos os dias.",
        after:
          "Os sistemas conversam sozinhos: uma ação acontece e as informações se sincronizam sem retrabalho.",
        before: [
          "Copiar o pedido para a planilha",
          "Conferir o pagamento na mão",
          "Avisar um cliente de cada vez",
        ],
        gains: [
          "Pedido registrado sozinho",
          "Pagamento confirmado no sistema",
          "Cliente avisado na hora",
        ],
        chips: [
          "APIs REST",
          "Integração entre sistemas",
          "Serviços externos",
          "Automação de rotinas",
        ],
        proof: {
          project: "PrismaFlow",
          link: "/projetos/prismaflow",
          text: "a API de um sistema de gestão para óticas, com várias lojas no mesmo sistema, cada uma com seus próprios dados.",
        },
        cta: {
          label: "Conversar sobre integrações",
          message:
            "Olá, Marcos! Vi seu portfólio e quero conversar sobre uma API ou integração entre sistemas.",
        },
        pieceLabel: {
          outside: "Ilustração de dois sistemas conectados e sincronizados",
          inside:
            "Esquema técnico da conexão: requisição, resposta e dados trafegando entre os sistemas",
        },
      },
    ],
    closing: {
      text: "Não sabe qual escolher? Me conte o problema que a gente descobre juntos.",
      cta: "Contar meu problema",
      message:
        "Olá, Marcos! Vi seu portfólio e quero te contar um problema do meu negócio para entender qual solução faz sentido.",
      response: "Resposta em menos de 15 minutos.",
    },
  },

  en: {
    eyebrow: "What I can build",
    title: "Technology applied to what your business needs.",
    description:
      "Every project starts with a real bottleneck or an opportunity. The solution grows from your operation and the people who use it every day.",
    ui: {
      today: "Today",
      after: "How it works",
      proof: "Done before",
      showInside: "See inside",
      showOutside: "See result",
      lensHint: "Move your mouse to see inside",
      lensLabel: "inside",
    },
    services: [
      {
        id: "systems",
        piece: 1,
        label: "01 · Custom web systems",
        headline: "Systems that follow how your business actually runs.",
        today:
          "Operations live in spreadsheets, WhatsApp and in people's heads.",
        after:
          "Everything centralized in a single dashboard, with access roles and real-time data.",
        before: [
          "“final_v3” spreadsheet",
          "“Did you see my order?”",
          "“Who was going to follow up?”",
        ],
        gains: [
          "Orders and customers in one dashboard",
          "Each person sees what they need",
          "Every pending item has an owner",
        ],
        chips: [
          "Admin panels",
          "Management systems",
          "Multiple access roles",
          "Records and tracking",
        ],
        proof: {
          project: "Jardim di Berlim",
          link: "/en/projects/jardim-di-berlim",
          text: "brokers, admins and investors in the same system, with a map of 171 lots.",
        },
        cta: {
          label: "Talk about systems",
          message:
            "Hi Marcos! I saw your portfolio and I'd like to talk about a web system for my business.",
        },
        pieceLabel: {
          outside:
            "Comparison: a spreadsheet and scattered messages become a board with the day's orders",
          inside:
            "Technical diagram of the panel: access roles and how the data relates",
        },
      },
      {
        id: "sites",
        piece: 2,
        label: "02 · Websites and landing pages",
        headline:
          "A digital presence that builds trust and creates opportunities.",
        today:
          "Customers search your name and find an outdated site, or nothing.",
        after:
          "A fast, clear, responsive page that positions your brand and turns visits into inquiries.",
        before: [
          "Outdated website",
          "Hard to read on a phone",
          "Customers can't find how to reach you",
        ],
        gains: [
          "Loads fast on any screen",
          "Shows clearly what you do",
          "WhatsApp one tap away",
        ],
        chips: [
          "Corporate websites",
          "Landing pages",
          "Content portals",
          "Product and service pages",
        ],
        proof: {
          project: "Midas",
          link: "/en/projects/midas-desenvolvimento",
          text: "high-standard corporate website, delivered in 30 days.",
        },
        cta: {
          label: "Talk about my website",
          message:
            "Hi Marcos! I saw your portfolio and I'd like to talk about a website or landing page.",
        },
        pieceLabel: {
          outside: "Comparison: an old website, unreadable on a phone, next to the new one",
          inside:
            "Technical diagram of the page: sections, loading, SEO and editable blocks",
        },
      },
      {
        id: "apis",
        piece: 3,
        label: "03 · APIs and integrations",
        headline: "Connected systems. More organized processes.",
        today: "Someone copies data from one system to another every day.",
        after:
          "Your systems talk to each other automatically: an action occurs and data syncs without manual work.",
        before: [
          "Copying orders into a spreadsheet",
          "Checking payments by hand",
          "Messaging customers one by one",
        ],
        gains: [
          "Orders are recorded automatically",
          "Payments confirmed in the system",
          "Customers notified right away",
        ],
        chips: [
          "REST APIs",
          "System integration",
          "External services",
          "Routine automation",
        ],
        proof: {
          project: "PrismaFlow",
          link: "/en/projects/prismaflow",
          text: "the API behind a management system for optical shops, with many stores in one system, each with its own data.",
        },
        cta: {
          label: "Talk about integrations",
          message:
            "Hi Marcos! I saw your portfolio and I'd like to talk about an API or system integration.",
        },
        pieceLabel: {
          outside: "Illustration of two connected, synchronized systems",
          inside:
            "Technical diagram of the connection: request, response and data flowing between systems",
        },
      },
    ],
    closing: {
      text: "Not sure which one fits? Tell me the problem and we'll figure it out together.",
      cta: "Tell me your problem",
      message:
        "Hi Marcos! I saw your portfolio and I'd like to tell you about a problem in my business to see which solution makes sense.",
      response: "Response in less than 15 minutes.",
    },
  },
};
