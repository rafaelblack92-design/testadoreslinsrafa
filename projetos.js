// =============================================================================
// CONFIGURAÇÃO DA CENTRAL DE TESTES — APPS LINSRAFA
// =============================================================================
// Edite APENAS este arquivo para adicionar, pausar, publicar, ocultar apps
// ou trocar links e ícones (sem precisar mexer no index.html!).
//
// STATUS DISPONÍVEIS PARA CADA PROJETO:
//   - "ativo"     -> Aberto para testes fechados (fluxo Passo 1 -> Passo 2).
//   - "pausado"   -> Aparece na página com selo "Testes pausados".
//   - "publicado" -> App já lançado! Exibe botão direto para a Google Play
//                    usando o campo "playStoreUrl".
//   - "oculto"    -> Some completamente da página.
//
// DICAS DE URL:
//   - Link focado em 1 app:   https://rafaelblack92-design.github.io/testadoreslinsrafa/?app=recibomeu
//   - Modo divulgação (dev):  https://rafaelblack92-design.github.io/testadoreslinsrafa/?dev=1
// =============================================================================

window.SITE_CONFIG = {
  // URL pública do site no GitHub Pages (usada para gerar links de convite e compartilhamento)
  siteUrl: "https://rafaelblack92-design.github.io/testadoreslinsrafa/",

  // E-mail oficial de suporte e feedback
  supportEmail: "suportelinsrafa@gmail.com",

  // Tempo (em minutos) para o Passo 2 resetar automaticamente para o Passo 1
  // (além de resetar automaticamente quando a pessoa fecha a aba/navegador)
  resetMinutes: 20,

  // OPCIONAL — Contador de visitas leve e sem cookies (ex: GoatCounter gratuito).
  // Deixe "" para não carregar nenhum script externo.
  // Exemplo: "https://seu-subdominio.goatcounter.com/count"
  goatCounterUrl: ""
};

window.PROJETOS_TESTE = [

  // ==================== INÍCIO DO PROJETO: RECIBO MEU ====================
  {
    id: "recibomeu",
    status: "ativo", // Opções: "ativo", "pausado", "publicado" ou "oculto"
    name: "Recibo MEU",
    category: "Produtividade & Documentos",
    accent: "#1565C0",
    description: "Emissão rápida de recibos profissionais em PDF com assinatura digital, logotipo, busca automática de CEP e arquitetura 100% offline com criptografia AES-256.",
    tags: ["100% Offline", "AES-256-GCM", "Sem Anúncios"],

    // Opcional: sugestões curtas do que o testador pode experimentar no app (deixe [] para ocultar)
    testFocus: [
      "Emitir um recibo em PDF e testar o compartilhamento",
      "Experimentar a assinatura digital e a busca automática de CEP"
    ],

    // ---- LINKS DO RECIBO MEU ----
    groupUrl: "https://groups.google.com/g/testadores-recibo-meu",
    testerUrl: "https://play.google.com/apps/testing/com.linsrafa.recibomeu",
    playStoreUrl: "", // Preencha quando mudar status para "publicado"

    // ---- ÍCONE DO APP ----
    // Coloque a imagem na pasta ./assets/ (ex: "./assets/icone-recibomeu.png")
    // Se deixar "" (ou se a imagem falhar), usa automaticamente o iconSvg abaixo.
    iconImg: "",
    iconSvg: `<svg viewBox="0 0 108 108" xmlns="http://www.w3.org/2000/svg">
      <rect width="108" height="108" fill="#1565C0"/>
      <path fill="#062E6F" d="M71.96,27.68 L108,63.72 L108,108 L63.72,108 L36.04,80.32 L36.04,31.78 L65.98,31.78 Z"/>
      <path fill="#FFFFFF" d="M36.04,27.68 L42.02,31.78 L48.01,27.68 L54,31.78 L54,76.22 L48.01,80.32 L42.02,76.22 L36.04,80.32 Z"/>
      <path fill="#C2FBFF" d="M54,31.78 L59.99,27.68 L65.98,31.78 L71.96,27.68 L71.96,80.32 L65.98,76.22 L59.99,80.32 L54,76.22 Z"/>
      <path fill="#71E2F0" d="M40.74,38.07 H54 V44.09 H40.74 Z"/>
      <path fill="#5488A8" d="M54,38.07 H67.26 V44.09 H54 Z"/>
      <path fill="#366796" d="M40.74,48.74 H54 V51.61 H40.74 Z M40.74,54.82 H54 V57.69 H40.74 Z M40.74,60.90 H54 V63.78 H40.74 Z M40.74,66.99 H54 V69.86 H40.74 Z"/>
      <path fill="#121149" d="M63.02,48.74 H67.26 V51.61 H63.02 Z M63.02,54.82 H67.26 V57.69 H63.02 Z M63.02,60.90 H67.26 V63.78 H63.02 Z M63.02,66.99 H67.26 V69.86 H63.02 Z"/>
    </svg>`
  },
  // ===================== FIM DO PROJETO: RECIBO MEU ======================


  // ==================== INÍCIO DO PROJETO: CINEBLEND =====================
  {
    id: "cineblend",
    status: "ativo", // Opções: "ativo", "pausado", "publicado" ou "oculto"
    name: "CineBlend",
    category: "Entretenimento & Cinema",
    accent: "#D600FF",
    description: "Curadoria cinematográfica inteligente com IA para misturar filmes e séries, descobrir títulos perfeitos e encontrar onde assistir nos streamings do Brasil.",
    tags: ["IA Cinematográfica", "Streamings BR", "Modo Escuro Neon"],

    testFocus: [
      "Misturar 2 filmes ou séries para testar as recomendações da IA",
      "Conferir os resultados de onde assistir nos streamings do Brasil"
    ],

    // ---- LINKS DO CINEBLEND ----
    groupUrl: "https://groups.google.com/g/testadores-do-cine-blend",
    testerUrl: "https://play.google.com/apps/testing/com.linsrafa.cineblend",
    playStoreUrl: "",

    // ---- ÍCONE DO APP ----
    iconImg: "",
    iconSvg: `<svg viewBox="0 0 108 108" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="cbGradIcon" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#00F3FF"/>
          <stop offset="55%" stop-color="#7B61FF"/>
          <stop offset="100%" stop-color="#D600FF"/>
        </linearGradient>
      </defs>
      <rect width="108" height="108" fill="#050814"/>
      <circle cx="54" cy="54" r="44" fill="none" stroke="url(#cbGradIcon)" stroke-width="3.2"/>
      <path d="M47 37 C50 25 60 22 68 18 L73 24 C66 28 59 31 56 37" fill="none" stroke="url(#cbGradIcon)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M34 38 H70 L64 66 H40 Z" fill="none" stroke="url(#cbGradIcon)" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M69 44 H77 C80 44 80 60 74 60 H66" fill="none" stroke="#D600FF" stroke-width="3.2" stroke-linecap="round"/>
      <polygon points="49,46 49,58 59,52" fill="none" stroke="url(#cbGradIcon)" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M42 66 H62 L69 83 H35 Z" fill="none" stroke="url(#cbGradIcon)" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="52" cy="76" r="3.6" fill="none" stroke="#00F3FF" stroke-width="2.4"/>
    </svg>`
  },
  // ===================== FIM DO PROJETO: CINEBLEND =======================


  // ================== INÍCIO DO PROJETO: JOGADA DA VEZ ===================
  {
    id: "jogadadavez",
    status: "ativo", // Opções: "ativo", "pausado", "publicado" ou "oculto"
    name: "Jogada da VEZ",
    category: "Jogos & Diversão",
    accent: "#00B8D4",
    description: "Arenas interativas de sorteios, dados, roletas e placares para animar encontros com amigos e família — sem cadastro e com dados salvos no dispositivo.",
    tags: ["Sem Cadastro", "Dados & Roleta", "Visual Arcade"],

    testFocus: [
      "Testar as arenas de dados, roleta e sorteio de nomes",
      "Verificar desempenho das animações e do placar no seu celular"
    ],

    // ---- LINKS DO JOGADA DA VEZ ----
    groupUrl: "https://groups.google.com/g/testadores-jogada-da-vez",
    testerUrl: "https://play.google.com/apps/testing/com.linsrafa.jogadadavez",
    playStoreUrl: "",

    // ---- ÍCONE DO APP ----
    iconImg: "",
    iconSvg: `<svg viewBox="0 0 108 108" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="jdvRing" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#26F2FF"/>
          <stop offset="100%" stop-color="#00BCD4"/>
        </linearGradient>
      </defs>
      <rect width="108" height="108" fill="#000000"/>
      <circle cx="54" cy="54" r="47" fill="#000000" stroke="url(#jdvRing)" stroke-width="5"/>
      <polygon points="18,52 36,42 62,55 44,65" fill="#3A66CC" stroke="#000000" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="18,52 44,65 44,91 18,78" fill="#365CC5" stroke="#000000" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="44,65 62,55 62,81 44,91" fill="#2B4EA8" stroke="#000000" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="24" cy="60" r="2.2" fill="#000000"/>
      <circle cx="38" cy="67" r="2.2" fill="#000000"/>
      <circle cx="31" cy="71.5" r="2.2" fill="#000000"/>
      <circle cx="24" cy="76" r="2.2" fill="#000000"/>
      <circle cx="38" cy="83" r="2.2" fill="#000000"/>
      <polygon points="52,16 74,27 52,39 30,27" fill="#C62828" stroke="#000000" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="30,27 52,39 52,65 30,53" fill="#A82525" stroke="#000000" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="52,39 74,27 74,53 52,65" fill="#8E1B1B" stroke="#000000" stroke-width="2.5" stroke-linejoin="round"/>
      <ellipse cx="52" cy="27.5" rx="4" ry="2.2" fill="#000000"/>
      <path d="M71,53 L63,76 C63,80 69,83 76,83 C83,83 89,80 89,76 L81,53 Z" fill="#32B832" stroke="#000000" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="76" cy="46" r="9.5" fill="#38C738" stroke="#000000" stroke-width="2.5"/>
    </svg>`
  }
  // =================== FIM DO PROJETO: JOGADA DA VEZ =====================

];
