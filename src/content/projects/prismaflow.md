---
title: PrismaFlow
kind: detailed
category: saas-platform
client: Produto próprio
clientEn: Own product
apresentacao:
  subtitle: Plataforma SaaS de gestão e vendas para óticas independentes.
  description: >
    Sistema web multi-empresa projetado para substituir planilhas e softwares
    legados caros. Centraliza receitas clínicas, vendas no balcão, crediário
    próprio e fluxo de caixa em uma operação rápida e intuitiva.
presentation:
  title: PrismaFlow
  subtitle: Multi-tenant SaaS management platform for independent optical shops.
  description: >
    A cloud platform engineered to replace spreadsheets and costly legacy
    software. It unifies clinical prescriptions, point-of-sale workflows,
    in-house installment plans, and cash flow into a fast, intuitive system.
caseStudy:
  pt:
    context: >
      Óticas independentes costumam ficar presas entre dois extremos: controles
      manuais sujeitos a falhas ou sistemas antigos caros, engessados e sem
      suporte. Na prática, isso gera furos de estoque, perda de histórico de
      receitas e dificuldade para acompanhar parcelas do crediário e o caixa
      diário.
    challenge: >
      Projetar um SaaS B2B acessível e rápido para o ritmo do balcão, sem abrir
      mão de rigor técnico. O sistema precisava isolar dados de múltiplas
      empresas (multi-tenant), suportar várias filiais por loja e permitir
      migração segura de bancos de dados legados.
    solution: >
      Desenvolvi o PrismaFlow de ponta a ponta como uma plataforma SaaS
      completa. O sistema integra o ciclo operacional inteiro da ótica: cadastro
      clínico com cálculo automático de adição, vendas vinculadas a armações e
      lentes, emissão de carnê próprio em A4, controle de despesas e alertas
      automáticos de receitas vencidas e cobranças do dia.
    features:
      - >
        Ficha clínica com matriz OD/OE e cálculo automático do grau de perto
        pela adição.
      - >
        Vendas no balcão ligando cliente, receita, armação, lentes e serviços,
        com controle de estoque.
      - >
        Crediário próprio com parcelamento, controle de inadimplência e carnê em
        A4.
      - >
        Painel diário com parcelas a vencer, despesas, aniversariantes e
        receitas vencidas.
      - >
        Várias empresas e filiais com dados isolados e acesso definido por
        perfil.
    results:
      - >
        Duas óticas reais operando em produção, com ambientes isolados.
      - >
        Mais de 7.500 clientes e históricos migrados de sistemas antigos,
        preservando os vínculos.
      - >
        Vendas, parcelas e caixa registrados no mesmo sistema.
      - >
        Alertas de receitas vencidas para apoiar o retorno dos clientes.
    role: >
      Arquiteto e desenvolvedor responsável por 100% do ciclo do produto, da
      concepção e modelagem de dados ao deploy em produção. Liderei a engenharia
      de backend e frontend, regras financeiras, segurança, scripts de migração
      de bancos legados e validação direta com usuários reais no balcão.
    architecture: >
      Backend construído em Node.js, Express e TypeScript com Prisma ORM sobre
      MySQL, estruturado em arquitetura modular por domínio (routes,
      controllers, services, repositories e DTOs). Implementa isolamento
      multi-tenant, suporte multi-branch, autenticação stateless via JWT,
      autorização baseada em papéis (RBAC), validação rigorosa de payloads e
      logs de auditoria. No frontend, arquitetura React modular orientada a
      domínio garante carregamento rápido, responsividade mobile-first e
      manutenção escalável.
    challenges:
      - >
        Isolar os dados de cada empresa e filial na mesma infraestrutura, com
        escopo obrigatório nas consultas e permissões por perfil.
      - >
        Migrar milhares de registros de bancos antigos sem perder vínculos entre
        clientes, receitas e vendas, com mapeamento entre chaves antigas e
        novas.
      - >
        Entregar muitas funções sem poluir a interface, com fluxos guiados
        pensados para o ritmo do balcão.
  en:
    context: >
      Independent optical shops are often stuck between error-prone manual
      records and expensive, rigid legacy software with no support. In daily
      operations, this leads to inventory discrepancies, lost prescription
      histories, and poor visibility over installment receivables and cash flow.
    challenge: >
      Architect an affordable, high-speed B2B SaaS tailored to retail counter
      workflows without sacrificing engineering rigor. The platform required
      strict multi-tenant data isolation, multi-branch support, and reliable
      migration from legacy desktop databases.
    solution: >
      I engineered PrismaFlow end-to-end as a production-ready SaaS platform. It
      unifies the entire optical retail workflow: clinical prescriptions with
      automatic near-vision calculation, frame and lens sales, printable A4
      installment booklets, expense tracking, and daily alerts for due payments
      and expiring prescriptions.
    features:
      - >
        Clinical prescription matrix (OD/OS) with automatic reading power
        calculation.
      - >
        Point of sale linking customer, prescription, frame, lenses and
        services, with inventory tracking.
      - >
        In-house installments with delinquency tracking and printable A4
        booklets.
      - >
        Daily overview of due installments, expenses, birthdays and expired
        prescriptions.
      - >
        Multiple businesses and branches with isolated data and role-based
        access.
    results:
      - >
        Two real optical businesses running in production, on isolated
        environments.
      - >
        Over 7,500 customer records and histories migrated from legacy systems,
        with relationships preserved.
      - >
        Sales, installments and cash flow recorded in one system.
      - >
        Expired prescription alerts to support customer follow-up.
    role: >
      End-to-end product architect and sole developer, taking PrismaFlow from
      initial domain modeling to production deployment. Led backend and frontend
      engineering, financial business rules, security, legacy database migration
      pipelines, and continuous validation with real store operators.
    architecture: >
      Backend built with Node.js, Express, and TypeScript using Prisma ORM and
      MySQL, organized into domain-driven modules (routes, controllers,
      services, repositories, and DTOs). Features strict multi-tenant isolation,
      multi-branch scoping, stateless JWT authentication, granular RBAC, schema
      validation, and audit trails. On the frontend, a modular React
      architecture delivers fast load times, mobile-first responsiveness, and
      clean maintainability.
    challenges:
      - >
        Isolating each business and branch on shared infrastructure, with
        mandatory data scoping and role-based permissions.
      - >
        Migrating thousands of legacy records without breaking links between
        customers, prescriptions and sales, using old-to-new key mapping.
      - >
        Offering many capabilities without UI clutter, through guided flows
        built for the pace of the sales counter.
highlight:
  pt:
    outcome: >
      SaaS B2B multi-empresa em produção real, substituindo sistemas legados e
      centralizando mais de 7.500 clientes.
    metrics:
      - value: "2"
        label: empresas reais operando em produção
      - value: 7.500+
        label: clientes migrados e ativos na base
  en:
    outcome: >
      Production-grade multi-tenant B2B SaaS replacing legacy software and
      centralizing over 7,500 customer records.
    metrics:
      - value: "2"
        label: real businesses running in production
      - value: 7,500+
        label: active customer records migrated
status: live
featured: true
published: true
stack:
  - Node.js
  - Express
  - TypeScript
  - Prisma ORM
  - MySQL
  - React
  - JWT
startDate: 01-06-2025
launchDate: 20-10-2025
thumb:
  desktop: /uploads/prismaflow-capa.webp
  mobile: /uploads/prismaflow-capa-mobile.webp
links:
  liveUrl: https://prismaflow.vercel.app/
gallery: []
video:
  src: https://pub-a7e90950960f409c954c1a6a936cb460.r2.dev/prismaflow-demo.mp4
  poster: /uploads/prismaflow-capa.webp
---
