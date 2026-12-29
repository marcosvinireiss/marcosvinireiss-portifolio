// src/components/sections/hero/i18n.ts

import type { Language } from "@/i18n/utils";

/** Textos da página e do painel genéricos desenhados no hero. */
interface ProductCopy {
  label: string;
  site: {
    url: string;
    brand: string;
    nav: string[];
    headline: string;
    sub: string;
    cta: string;
    rating: string;
    servicesTitle: string;
    services: string[];
    quote: string;
  };
  panel: {
    title: string;
    period: string;
    revenueLabel: string;
    revenue: string;
    ordersLabel: string;
    orders: string;
    months: string[];
    monthly: string[];
    funnelTitle: string;
    funnel: string[];
    tasksTitle: string;
    tasks: string[];
  };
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
  product: ProductCopy;
}

// A marca e os dados dos mocks são ilustrativos: não representam clientes nem resultados.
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
    product: {
      label:
        "Ilustração: um site no computador e no celular, e o painel que organiza o negócio",
      site: {
        url: "suaempresa.com.br",
        brand: "suamarca",
        nav: ["Início", "Serviços", "Contato"],
        headline: "Seu negócio aberto o dia todo",
        sub: "Uma página rápida que transforma visitas em contatos",
        cta: "Pedir orçamento",
        rating: "4,9 · avaliações de clientes",
        servicesTitle: "O que oferecemos",
        services: ["Produtos", "Serviços", "Suporte"],
        quote: "Achei pelo site e pedi na hora.",
      },
      panel: {
        title: "Painel",
        period: "Últimos 6 meses",
        revenueLabel: "Faturamento",
        revenue: "R$ 48,2 mil",
        ordersLabel: "Pedidos",
        orders: "126",
        months: ["Jul", "Ago", "Set", "Out", "Nov", "Dez"],
        monthly: ["R$ 28 mil", "R$ 31 mil", "R$ 30 mil", "R$ 37 mil", "R$ 42 mil", "R$ 48,2 mil"],
        funnelTitle: "Funil de vendas",
        funnel: ["Contatos", "Propostas", "Fechados"],
        tasksTitle: "Para hoje",
        tasks: ["09:00 · Orçamento", "11:30 · Entrega", "15:00 · Reunião"],
      },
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
    product: {
      label:
        "Illustration: a website on desktop and phone, and the dashboard that organizes the business",
      site: {
        url: "yourcompany.com",
        brand: "yourbrand",
        nav: ["Home", "Services", "Contact"],
        headline: "Your business open all day",
        sub: "A fast page that turns visits into contacts",
        cta: "Request a quote",
        rating: "4.9 · customer reviews",
        servicesTitle: "What we offer",
        services: ["Products", "Services", "Support"],
        quote: "Found the site and ordered right away.",
      },
      panel: {
        title: "Dashboard",
        period: "Last 6 months",
        revenueLabel: "Revenue",
        revenue: "$48.2k",
        ordersLabel: "Orders",
        orders: "126",
        months: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        monthly: ["$28k", "$31k", "$30k", "$37k", "$42k", "$48.2k"],
        funnelTitle: "Sales funnel",
        funnel: ["Leads", "Proposals", "Closed"],
        tasksTitle: "For today",
        tasks: ["9:00 · Quote", "11:30 · Delivery", "3:00 · Meeting"],
      },
    },
  },
};
