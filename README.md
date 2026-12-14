# Central de Testes — Apps linsrafa

Página oficial do Programa de Testes Fechados na Google Play:
**https://rafaelblack92-design.github.io/testadoreslinsrafa/**

## Estrutura do repositório

```text
testadoreslinsrafa/
├── index.html          # Interface e lógica da página (não precisa editar no dia a dia)
├── projetos.js         # Lista de aplicativos e configurações (EDITE AQUI)
├── README.md           # Guia rápido
└── assets/
    ├── logo-linsrafa.jpg
    ├── capa-linsrafa.jpg
    └── icone-seu-app.png   # Opcional: ícones dos aplicativos
```

## Como gerenciar os aplicativos (`projetos.js`)

Edite apenas o arquivo `projetos.js`:

- **Mudar o status de um app** (campo `status`):
  - `"ativo"` — aberto para testes fechados (Passo 1 → Passo 2, com reset automático ao fechar a aba ou após 20 minutos).
  - `"pausado"` — exibe selo de *Testes pausados*.
  - `"publicado"` — app já lançado; mostra botão direto **Baixar na Google Play** usando `playStoreUrl`.
  - `"oculto"` — remove o app da página.
- **Trocar o ícone de um app:**
  1. Suba a imagem quadrada (ex.: `512x512` em `.png` ou `.webp`) dentro da pasta `assets/`.
  2. Preencha `iconImg: "./assets/nome-do-arquivo.png"` no bloco do app em `projetos.js`.
  3. Se a imagem falhar ou ficar vazia (`""`), o site usa automaticamente o `iconSvg`.
- **Sugestões do que testar:** edite o array `testFocus` (ou deixe `[]` para ocultar).
- **Métricas leves sem cookies (opcional):** preencha `goatCounterUrl` em `SITE_CONFIG` com seu endpoint gratuito do GoatCounter.

## Atalhos úteis de URL

- **Link focado em 1 aplicativo:**
  `https://rafaelblack92-design.github.io/testadoreslinsrafa/?app=recibomeu`
- **Modo Divulgação (para copiar convites prontos para o WhatsApp):**
  `https://rafaelblack92-design.github.io/testadoreslinsrafa/?dev=1`
