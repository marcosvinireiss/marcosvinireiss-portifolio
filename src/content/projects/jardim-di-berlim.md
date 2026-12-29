---
title: "Jardim di Berlim"
kind: detailed
category: web-system
client: Appia Engenharia
apresentacao:
  subtitle: Divulgação e gestão comercial em uma única solução.
  description: >
    Uma plataforma para apresentar o empreendimento e organizar sua operação
    comercial. Imobiliárias cadastram interessados, solicitam reservas e
    acompanham negociações em um ambiente centralizado.
presentation:
  title: Jardim di Berlim
  subtitle: Marketing and sales management in one solution.
  description: >
    A platform to showcase the development and organize its sales operation.
    Real estate agencies register potential buyers, request reservations and
    manage sales opportunities through a centralized environment.
caseStudy:
  pt:
    context: >
      A Appia Engenharia precisava estruturar a comercialização do Jardim di
      Berlim, um condomínio de lotes em São José de Ribamar. Além de apresentar
      o empreendimento ao público, era necessário organizar a atuação das
      imobiliárias parceiras, acompanhar o interesse dos compradores e controlar
      a disponibilidade dos terrenos.
    challenge: >
      Reunir a divulgação do empreendimento e a operação comercial em soluções
      integradas. O processo precisava oferecer uma visão clara dos lotes
      disponíveis, reservados e vendidos, organizar os cadastros de imobiliárias
      e potenciais clientes e estabelecer um fluxo controlado para solicitação e
      aprovação de reservas.
    solution: >
      Foi desenvolvida uma solução composta por uma landing page de apresentação
      do empreendimento e um sistema de gestão comercial. Enquanto o site
      apresenta o projeto, seus diferenciais e áreas de lazer, o ambiente
      interno permite acompanhar os lotes em um mapa interativo, administrar
      imobiliárias parceiras e gerenciar interessados, reservas e vendas. As
      imobiliárias podem cadastrar leads e solicitar a reserva de lotes,
      enquanto os administradores avaliam e aprovam as solicitações. A
      plataforma também reúne indicadores comerciais e financeiros para
      acompanhar a operação.
    features:
      - >
        Landing page com apresentação do empreendimento, localização,
        diferenciais e áreas de lazer.
      - >
        Mapa interativo com 171 lotes, mostrando disponibilidade, reservas e
        vendas.
      - >
        Cadastro e aprovação de imobiliárias parceiras, com três perfis de
        acesso.
      - >
        Cadastro de interessados e solicitação de reservas pelas imobiliárias,
        com aprovação da administração.
      - >
        Painel com indicadores de vendas, VGV, receita mensal, ticket médio e
        ranking de imobiliárias.
    results:
      - >
        Lotes, imobiliárias, interessados e negociações controlados em um único
        sistema.
      - >
        Reservas passam pela aprovação da administração antes de serem
        confirmadas.
      - >
        Situação comercial de cada terreno visível em um só mapa.
      - >
        Um endereço próprio para apresentar o empreendimento e direcionar
        interessados ao processo de venda.
    role: >
      Atuação no desenvolvimento frontend e backend da solução, incluindo a
      landing page, o sistema de gestão comercial, a implementação das
      funcionalidades, integração entre interfaces e API e estruturação das
      operações de dados. Participação nas decisões de implementação e
      organização da arquitetura da aplicação.
    architecture: >
      A solução foi organizada em duas aplicações integradas: uma interface
      pública desenvolvida com Next.js e uma API em Node.js responsável pelas
      operações do sistema comercial. O frontend utiliza TypeScript para
      estruturar os dados e interações, enquanto o PostgreSQL armazena as
      informações de lotes, imobiliárias, leads, reservas e vendas. A API
      centraliza as regras de negócio e disponibiliza endpoints específicos para
      o dashboard, consolidando indicadores financeiros, análises temporais,
      rankings e distribuição de estoque. O fluxo de reservas considera as
      solicitações realizadas pelas imobiliárias e sua aprovação pelos
      administradores. Essa separação permite evoluir as interfaces e
      funcionalidades sem concentrar toda a lógica comercial no frontend.
    challenges:
      - >
        Representar a disponibilidade de 171 lotes de forma clara. Um mapa
        dinâmico relaciona cada terreno à sua situação comercial.
      - >
        Organizar o fluxo entre imobiliárias e administração. Cada perfil acessa
        o que precisa, e toda reserva passa por aprovação antes da confirmação.
      - >
        Apresentar o empreendimento com o posicionamento premium da marca. A
        landing page usa narrativa visual, imagens imersivas e transições.
  en:
    context: >
      Appia Engenharia needed to structure the sales operation for Jardim di
      Berlim, a residential land development in São José de Ribamar, Brazil.
      Beyond presenting the project to potential buyers, the company needed to
      organize partner agencies, track customer interest and manage land
      availability.
    challenge: >
      Bring the development's marketing presence and sales operations together
      through integrated solutions. The process needed to provide a clear view
      of available, reserved and sold lots, organize agency and customer
      registrations, and establish a controlled reservation request and approval
      workflow.
    solution: >
      A digital solution was developed, combining a promotional landing page
      with an internal sales management system. While the website showcases the
      development, its features and leisure facilities, the internal platform
      provides an interactive lot map, partner agency management, lead
      registration and reservation and sales tracking. Real estate agencies can
      register leads and request lot reservations, while administrators review
      and approve those requests. The platform also brings together commercial
      and financial indicators to support operational monitoring.
    features:
      - >
        Landing page presenting the development, its location, features and
        leisure facilities.
      - >
        Interactive map with 171 lots, showing availability, reservations and
        sales.
      - >
        Partner agency registration and approval, with three access roles.
      - >
        Lead registration and reservation requests by agencies, approved by
        administrators.
      - >
        Dashboard with sales, GDV, monthly revenue, average ticket and agency
        ranking.
    results:
      - >
        Lots, agencies, leads and sales opportunities managed in a single
        system.
      - >
        Reservations are approved by administrators before being confirmed.
      - >
        The commercial status of every lot visible on a single map.
      - >
        A dedicated website to present the development and guide buyers into the
        sales process.
    role: >
      Contributed to frontend and backend development, including the landing
      page, sales management system, feature implementation, frontend and API
      integration, and data operations. Also participated in implementation
      decisions and application architecture.
    architecture: >
      The solution was organized into two integrated layers: a public interface
      built with Next.js and a Node.js API responsible for the commercial system
      operations. The frontend uses TypeScript to structure data and
      interactions, while PostgreSQL stores information about lots, agencies,
      leads, reservations and sales. The API centralizes business rules and
      provides dedicated dashboard endpoints, consolidating financial
      indicators, time-based analysis, rankings and inventory distribution. The
      reservation workflow handles requests submitted by agencies and their
      approval by administrators. This separation allows interfaces and features
      to evolve without concentrating all business logic in the frontend.
    challenges:
      - >
        Representing the availability of 171 lots clearly. A dynamic map links
        each lot to its commercial status.
      - >
        Organizing the workflow between agencies and administrators. Each role
        accesses what it needs, and every reservation is approved before
        confirmation.
      - >
        Presenting the development in line with the brand's premium positioning.
        The landing page uses visual storytelling, immersive imagery and
        transitions.
highlight:
  pt:
    outcome: >
      Divulgação do empreendimento e gestão comercial conectadas em uma única
      solução.
    metrics:
      - value: "171"
        label: lotes acompanhados em um mapa interativo
      - value: "3"
        label: perfis de acesso ao sistema
  en:
    outcome: |
      Property marketing and sales management connected in one solution.
    metrics:
      - value: "171"
        label: lots managed through an interactive map
      - value: "3"
        label: system access roles
status: live
featured: true
published: true
stack:
  - Next.js
  - TypeScript
  - Node.js
  - PostgreSQL
startDate: 01-09-2025
launchDate: 24-12-2025
thumb:
  desktop: /uploads/jdb-capa.webp
  mobile: /uploads/jdb-capa-mobile.webp
links:
  liveUrl: https://jardimdiberlim.vercel.app/
gallery:
  - src: /uploads/jdb-home-manifesto.webp
    title: Narrativa e posicionamento do empreendimento
    description: Seção editorial da landing page que apresenta o conceito
      arquitetônico, a localização em São José de Ribamar e o posicionamento do
      Jardim di Berlim.
    alt: Seção inicial da landing page do Jardim di Berlim apresentando o conceito e
      manifesto do condomínio
  - src: /uploads/jdb-piscina.webp
    title: Infraestrutura e áreas de lazer
    description: Apresentação visual dos espaços comuns e equipamentos de lazer do
      condomínio, conduzindo o visitante pelos diferenciais do projeto.
    alt: Galeria visual da área de lazer e piscina do Jardim di Berlim na landing
      page
  - src: /uploads/jdb-mapa.webp
    title: Mapa interativo de disponibilidade
    description: Visualização dinâmica dos 171 lotes com identificação imediata de
      unidades disponíveis, reservadas e vendidas para apoiar a negociação.
    alt: Mapa interativo do Jardim di Berlim exibindo a situação comercial dos 171
      lotes
  - src: /uploads/jdb-tela-login.webp
    title: Acesso restrito ao ambiente comercial
    description: Porta de entrada autenticada para administradores, corretores e
      imobiliárias parceiras com controle de permissão por perfil.
    alt: Tela de login do sistema de gestão comercial do Jardim di Berlim
  - src: /uploads/jdb-dashboard-adm.webp
    title: Dashboard administrativo e financeiro
    description: Painel consolidado com indicadores de VGV, receita mensal, ticket
      médio, estoque de lotes e rankings de desempenho das imobiliárias.
    alt: Dashboard administrativo exibindo indicadores financeiros, vendas e
      reservas do empreendimento
  - src: /uploads/jdb-dashboard-imobiliaria.webp
    title: Painel operacional da imobiliária parceira
    description: Visão dedicada às imobiliárias credenciadas para acompanhar leads
      cadastrados, solicitações de reserva e andamento das negociações.
    alt: Dashboard da imobiliária parceira com resumo de leads e reservas
      solicitadas
  - src: /uploads/jdb-cadastro-imobiliaria.webp
    title: Credenciamento de imobiliárias parceiras
    description: Fluxo de cadastro e validação de empresas parceiras antes da
      liberação de acesso à operação comercial do empreendimento.
    alt: Formulário de cadastro e credenciamento de imobiliárias parceiras no
      sistema
  - src: /uploads/jdb-cadastro-cliente.webp
    title: Registro e gestão de interessados (leads)
    description: Cadastro estruturado de potenciais compradores pelas imobiliárias,
      vinculando cada cliente às oportunidades e lotes de interesse.
    alt: Tela de cadastro de clientes interessados no sistema comercial do Jardim di
      Berlim
  - src: /uploads/jdb-nova-reserva.webp
    title: Solicitação e controle de reservas
    description: Interface para abertura de reserva vinculando cliente, lote
      disponível e imobiliária, submetendo a solicitação à aprovação
      administrativa.
    alt: Formulário de solicitação de nova reserva de lote no sistema comercial
---
