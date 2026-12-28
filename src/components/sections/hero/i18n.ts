// src/components/sections/hero/i18n.ts

import type { Language } from "@/i18n/utils";

export type FlowTone = "scheduled" | "progress" | "paid";

export interface FlowItem {
  customer: string;
  message: string;
  time: string;
  result: string;
  detail: string;
  status: string;
  tone: FlowTone;
}

interface HeroCopy {
  title: string;
  highlight: string;
  description: string;
  descriptionShort: string;
  contact: string;
  projects: string;
  whatsappMessage: string;
  availability: Record<"available" | "upcoming" | "unavailable", string>;
  flow: {
    label: string;
    inboxTitle: string;
    inboxHint: string;
    boardTitle: string;
    boardHint: string;
    boardFooter: string;
    items: FlowItem[];
  };
}

// Os dados do mock são ilustrativos: não representam clientes nem resultados.
export const heroCopy: Record<Language, HeroCopy> = {
  "pt-br": {
    title: "Seu negócio precisa de mais do que um site.",
    highlight: "Precisa da solução certa.",
    description:
      "Desenvolvo sistemas web, sites e experiências digitais sob medida para empresas e empreendedores que querem organizar processos, fortalecer sua presença digital e tirar novos projetos do papel.",
    descriptionShort:
      "Sites e sistemas sob medida para organizar seu negócio e tirar projetos do papel.",
    contact: "Conversar sobre meu projeto",
    projects: "Explorar projetos",
    whatsappMessage:
      "Olá! Encontrei seu portfólio e gostaria de conversar sobre um projeto.",
    availability: {
      available: "Disponível para projetos",
      upcoming: "Disponível em breve",
      unavailable: "Indisponível no momento",
    },
    flow: {
      label:
        "Ilustração: mensagens soltas de clientes viram agenda, pedidos e pagamentos organizados",
      inboxTitle: "Mensagens sem resposta",
      inboxHint: "Tudo misturado no celular",
      boardTitle: "Seu dia organizado",
      boardHint: "Hoje",
      boardFooter: "Agenda, pedidos e pagamentos em um só lugar",
      items: [
        {
          customer: "Ana",
          message: "Tem horário sexta à tarde?",
          time: "09:12",
          result: "Ana · sexta, 15h",
          detail: "Horário reservado",
          status: "Agendado",
          tone: "scheduled",
        },
        {
          customer: "Carlos",
          message: "Meu pedido já saiu?",
          time: "09:15",
          result: "Pedido 128 · Carlos",
          detail: "Entrega no seu bairro",
          status: "A caminho",
          tone: "progress",
        },
        {
          customer: "Júlia",
          message: "Posso pagar no Pix?",
          time: "09:31",
          result: "R$ 86,00 · Júlia",
          detail: "Pagamento por Pix",
          status: "Pago",
          tone: "paid",
        },
      ],
    },
  },
  en: {
    title: "Your business needs more than a website.",
    highlight: "It needs the right solution.",
    description:
      "I build custom web systems, websites, and digital experiences for businesses and entrepreneurs looking to streamline processes, strengthen their digital presence, and bring new projects to life.",
    descriptionShort:
      "Custom websites and systems to organize your business and bring projects to life.",
    contact: "Let's discuss your project",
    projects: "Explore projects",
    whatsappMessage:
      "Hello! I found your portfolio and would like to discuss a project.",
    availability: {
      available: "Available for projects",
      upcoming: "Available soon",
      unavailable: "Currently unavailable",
    },
    flow: {
      label:
        "Illustration: scattered customer messages become an organized schedule, orders and payments",
      inboxTitle: "Unanswered messages",
      inboxHint: "All mixed up on your phone",
      boardTitle: "Your day, organized",
      boardHint: "Today",
      boardFooter: "Schedule, orders and payments in one place",
      items: [
        {
          customer: "Anna",
          message: "Any slot on Friday afternoon?",
          time: "9:12",
          result: "Anna · Friday, 3 pm",
          detail: "Time slot booked",
          status: "Booked",
          tone: "scheduled",
        },
        {
          customer: "Chris",
          message: "Has my order shipped?",
          time: "9:15",
          result: "Order 128 · Chris",
          detail: "Delivery in your area",
          status: "On the way",
          tone: "progress",
        },
        {
          customer: "Julia",
          message: "Can I pay online?",
          time: "9:31",
          result: "$24.00 · Julia",
          detail: "Online payment",
          status: "Paid",
          tone: "paid",
        },
      ],
    },
  },
};
