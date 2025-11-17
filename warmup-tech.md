---
status: completed
version: 1.0.0
last_updated: 2025-11-10
confidence_level: high
analysis_mode: automatic_codebase_exploration
---

# Especificação Técnica - Encurtador de URL

## 📋 Informações do Projeto

**Nome**: Encurtador de URL - SPA em React + Firebase
**Tipo**: SPA (Single Page Application)
**Objetivo**: Sistema de encurtamento de URLs com histórico e redirecionamento automático

🟢 **Fonte**: `specs/SPEC.md:1-4`, `warmup-project.md:11-12`

---

## 🏗️ Arquitetura

### Padrão Arquitetural
- **Container/Presenter Pattern** para componentes React
  - Container: Gerencia estado, efeitos e chamadas a serviços
  - Presenter: UI pura, sem efeitos colaterais

🟢 **Fonte**: `specs/CODE-STANDARDS.md:14-16`, estrutura de arquivos `src/components/*/`

### Estrutura de Diretórios
```
codebase/web/
├── src/
│   ├── components/           # Componentes React (Container + Presenter)
│   │   ├── UrlShortener/
│   │   ├── HistoryList/
│   │   ├── RedirectHandler/
│   │   └── Layout/
│   ├── services/             # Lógica de negócio e APIs
│   │   ├── firebase-config.js
│   │   └── url-service.js
│   ├── App.jsx              # Roteamento principal
│   └── main.jsx             # Entry point
├── tests/
│   └── e2e/                 # Testes Playwright
│       ├── url-shortener.spec.js
│       └── click-counter.spec.js
├── package.json
├── vite.config.js
└── playwright.config.js
```

🟢 **Fonte**: Análise de estrutura de arquivos em `codebase/web/src/`

---

## 🛠️ Stack Tecnológica

### Frontend
| Tecnologia | Versão | Propósito | Confiança |
|------------|--------|-----------|-----------|
| React | 18.2.0 | Framework UI | 🟢 `package.json:18` |
| React Router DOM | 6.20.0 | Roteamento SPA | 🟢 `package.json:20` |
| Vite | 5.0.8 | Build tool e dev server | 🟢 `package.json:32` |
| CSS Modules | - | Estilos scoped | 🟢 `specs/SPEC.md:43` |

### Backend/Database
| Tecnologia | Versão | Propósito | Confiança |
|------------|--------|-----------|-----------|
| Firebase SDK | 10.7.1 | Realtime Database | 🟢 `package.json:21` |
| Firebase Realtime Database | - | Armazenamento de URLs | 🟢 `specs/SPEC.md:50-57` |
| localStorage | - | Fallback quando Firebase indisponível | 🟢 `src/services/url-service.js:7-26` |

### Testes
| Tecnologia | Versão | Propósito | Confiança |
|------------|--------|-----------|-----------|
| Playwright | 1.40.1 | Testes E2E | 🟢 `package.json:24` |

### Ferramentas de Desenvolvimento
| Tecnologia | Versão | Propósito | Confiança |
|------------|--------|-----------|-----------|
| ESLint | 8.55.0 | Análise estática de código | 🟢 `package.json:27` |
| Prettier | 3.1.1 | Formatação de código | 🟢 `package.json:31` |
| @vitejs/plugin-react | 4.2.1 | Plugin React para Vite | 🟢 `package.json:26` |

---

## 🔀 Roteamento

| Rota | Componente | Descrição | Confiança |
|------|------------|-----------|-----------|
| `/` | UrlShortenerContainer | Tela principal de encurtamento | 🟢 `src/App.jsx:12` |
| `/historico` | HistoryListContainer | Listagem de URLs encurtadas | 🟢 `src/App.jsx:13` |
| `/:shortCode` | RedirectHandlerContainer | Redirecionamento para URL original | 🟢 `src/App.jsx:15` |

**Layout**: Todas as rotas principais (`/` e `/historico`) usam o componente `Layout` como wrapper.

🟢 **Fonte**: `src/App.jsx:8-22`

---

## 🧩 Componentes

### UrlShortener (Tela Principal)
**Responsabilidade**: Encurtar URLs e exibir resultado

**Container** (`UrlShortener.container.jsx`):
- Gerencia estados: idle, loading, success, error
- Chama `createShortUrl()` do url-service
- Passa dados para Presenter

**Presenter** (`UrlShortener.presenter.jsx`):
- Input de URL com validação visual
- Botão "Encurtar" (desabilitado durante loading)
- Card de resultado com link curto + botão "Copiar"
- Mensagens de erro amigáveis
- Loading spinner

🟢 **Fonte**: `specs/SPEC.md:95-102`, estrutura de arquivos

---

### HistoryList (Histórico)
**Responsabilidade**: Listar URLs encurtadas ordenadas por data

**Container** (`HistoryList.container.jsx`):
- Busca lista via `getAllUrls()` do url-service
- Ordena por `createdAt` descendente

**Presenter** (`HistoryList.presenter.jsx`):
- Lista de cards (URL original truncada, link curto, data)
- Estado vazio: "Nenhuma URL encurtada ainda"
- Loading skeleton durante carregamento

🟢 **Fonte**: `specs/SPEC.md:104-112`, `src/services/url-service.js:144-167`

---

### RedirectHandler (Redirecionamento)
**Responsabilidade**: Redirecionar shortCode para URL original

**Container** (`RedirectHandler.container.jsx`):
- Extrai `shortCode` da URL via `useParams()`
- Busca no database via `getUrlByShortCode()`
- Executa `window.location.href = target`
- Incrementa contador de cliques

**Presenter** (`RedirectHandler.presenter.jsx`):
- Loading enquanto busca
- Erro 404 se shortCode não existir

🟢 **Fonte**: `specs/SPEC.md:114-117`, `src/App.jsx:15`

---

### Layout
**Responsabilidade**: Estrutura comum das páginas

**Elementos**:
- Header fixo com logo/título
- Navegação: links para `/` e `/historico`
- Área de conteúdo (React Router Outlet)
- Responsivo: menu hamburguer em mobile

🟢 **Fonte**: `specs/SPEC.md:87-93`

---

## 🔧 Serviços

### firebase-config.js
**Responsabilidade**: Configuração e inicialização do Firebase

**Funções**:
- Inicializa Firebase App com credenciais do `.env`
- Exporta instância do Realtime Database
- Fallback inteligente: se credenciais inválidas/teste, não inicializa

**Variáveis de Ambiente**:
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_DATABASE_URL`

🟢 **Fonte**: `src/services/firebase-config.js:1-32`, `specs/SPEC.md:34-37`

---

### url-service.js
**Responsabilidade**: Lógica de negócio de URLs

**Funções Públicas** (com JSDoc):

#### `isValidUrl(url: string): boolean`
- Valida formato da URL (regex `/^https?:\/\/.+/`)
- 🟢 **Fonte**: `src/services/url-service.js:46-48`

#### `createShortUrl(targetUrl: string): Promise<object>`
- Valida URL
- Busca se já existe (`findExistingUrl`)
- Se existir: retorna objeto existente
- Se não: gera shortCode (7 chars aleatórios), salva no database
- Retorna: `{ shortCode, shortLink, target, createdAt, clickCount }`
- 🟢 **Fonte**: `src/services/url-service.js:96-138`

#### `getAllUrls(): Promise<array>`
- Busca todas URLs do database
- Ordena por `createdAt` descendente
- 🟢 **Fonte**: `src/services/url-service.js:144-167`

#### `getUrlByShortCode(shortCode: string): Promise<object|null>`
- Busca URL específica pelo shortCode
- Retorna null se não encontrar
- 🟢 **Fonte**: `src/services/url-service.js:174-194`

#### `incrementClickCount(shortCode: string): Promise<void>`
- Incrementa contador de cliques atomicamente (via `runTransaction`)
- 🟢 **Fonte**: `src/services/url-service.js:196-228`

**Funções Privadas**:
- `generateShortCode()`: Gera código aleatório de 7 caracteres
- `findExistingUrl(targetUrl)`: Busca URL duplicada no database
- `getLocalData()`, `setLocalData()`: Helpers para fallback localStorage

**Fallback Strategy**:
- Se Firebase falhar ou credenciais inválidas → usa localStorage
- Garante funcionamento mesmo sem backend configurado
- 🟢 **Fonte**: `src/services/url-service.js:7-26`, `firebase-config.js:20-29`

---

## 💾 Modelo de Dados

### Firebase Realtime Database

**Estrutura JSON**:
```json
{
  "urls": {
    "abc123X": {
      "shortCode": "abc123X",
      "shortLink": "https://seu-dominio.com/abc123X",
      "target": "https://example.com/very-long-url",
      "createdAt": 1699564800000,
      "clickCount": 42
    }
  }
}
```

**Campos**:
| Campo | Tipo | Descrição | Confiança |
|-------|------|-----------|-----------|
| `shortCode` | string | 7 caracteres únicos (usado como key) | 🟢 `specs/SPEC.md:53` |
| `shortLink` | string | URL completa do link curto | 🟢 `specs/SPEC.md:54` |
| `target` | string | URL original (validado: `^https?://`) | 🟢 `specs/SPEC.md:55` |
| `createdAt` | number | Timestamp em milliseconds | 🟢 `specs/SPEC.md:56` |
| `clickCount` | number | Contador de acessos ao link | 🟢 `src/services/url-service.js:116` |

**Indexação**: O shortCode é usado diretamente como chave do objeto, permitindo lookup O(1).

🟢 **Fonte**: `specs/SPEC.md:50-57`, `src/services/url-service.js:111-117`

---

## 🧪 Estratégia de Testes

### Testes E2E (Playwright)

**Configuração**:
- Porta: 5173 (dev server Vite)
- Modo: Headed (janelas visíveis)
- Trace: Always on (para análise post-mortem)
- Screenshot: Apenas em falhas
- Vídeo: No primeiro retry
- Paralelização: Desabilitada (`fullyParallel: false`)
- Retries: 0 (debugging)

🟢 **Fonte**: `playwright.config.js:3-21`

**Scripts**:
```bash
npm run test:e2e              # Headless
npm run test:e2e:headed       # Com interface
npm run test:e2e:trace        # Headed + trace on
npm run test:e2e:report       # Abre HTML report
npm run test:e2e:trace:view   # Visualiza trace
```

🟢 **Fonte**: `package.json:10-14`

**Cenários de Teste** (baseado em `specs/SPEC.md:133-163`):

1. **Encurtar URL com sucesso**
   - Preencher input com URL válida
   - Clicar "Encurtar"
   - Verificar link curto aparece
   - Verificar botão "Copiar" funciona

2. **Validação de URL inválida**
   - Tentar encurtar URL sem http/https
   - Verificar mensagem de erro

3. **URL duplicada retorna mesmo link**
   - Encurtar URL duas vezes
   - Verificar retorna mesmo shortCode

4. **Histórico mostra URLs**
   - Encurtar 2 URLs
   - Navegar para `/historico`
   - Verificar ambas aparecem ordenadas

5. **Redirecionamento funciona**
   - Encurtar URL
   - Acessar link curto
   - Verificar redirecionamento

🟢 **Fonte**: `specs/SPEC.md:133-163`

🟡 **Inferência**: Cenários podem estar implementados em `tests/e2e/url-shortener.spec.js` (não analisado em detalhe, mas arquivo existe)

---

## 🎨 Design System

### Responsividade
- **Estratégia**: Mobile-first
- 🟢 **Fonte**: `specs/SPEC.md:122`

### Paleta de Cores
| Cor | Hex | Uso | Confiança |
|-----|-----|-----|-----------|
| Roxo (Primária) | #7C3AED | Elementos principais | 🟢 `specs/SPEC.md:124` |
| Cinza Grafite (Secundária) | #111827 | Backgrounds | 🟢 `specs/SPEC.md:125` |
| Verde Água (Ação) | #14B8A6 | Botões de ação | 🟢 `specs/SPEC.md:126` |
| Preto Suave (Alternativo) | #1E293B | Fundos secundários | 🟢 `specs/SPEC.md:127` |

### Tipografia
- **Fonte**: Inter (Google Fonts)
- 🟢 **Fonte**: `specs/SPEC.md:128`

### Espaçamento
- **Sistema**: 4 / 8 / 16 / 24px (fluido)
- 🟢 **Fonte**: `specs/SPEC.md:129`

### Componentes UI
- Botões, inputs e cards com estilos consistentes
- CSS Modules para scoping
- 🟢 **Fonte**: `specs/SPEC.md:129`, `specs/SPEC.md:43`

---

## 📐 Padrões de Código

### Nomenclatura
| Tipo | Convenção | Exemplo | Confiança |
|------|-----------|---------|-----------|
| Componentes | PascalCase | `UrlShortener` | 🟢 `specs/CODE-STANDARDS.md:22` |
| Arquivos utils/services | kebab-case | `url-service.js` | 🟢 `specs/CODE-STANDARDS.md:23` |
| Funções/variáveis | camelCase | `createShortUrl` | 🟢 `specs/CODE-STANDARDS.md:24` |
| Constantes | UPPER_SNAKE_CASE | `URL_REGEX` | 🟢 `specs/CODE-STANDARDS.md:25` |
| Test IDs | data-testid kebab | `data-testid="url-input"` | 🟢 `specs/CODE-STANDARDS.md:26` |

### Estilo de Código
- JavaScript moderno (ES2020+)
- Indentação: 2 espaços
- Componentes pequenos e claros
- Estados bem definidos: `idle`, `loading`, `success`, `error`
- Mensagens de erro legíveis para o usuário

🟢 **Fonte**: `specs/CODE-STANDARDS.md:28-32`

### Documentação
- **JSDoc** para funções públicas de serviços
- Exemplo implementado em `url-service.js`

🟢 **Fonte**: `src/services/url-service.js:28-48` (exemplos de JSDoc)

---

## 🔒 Segurança e Boas Práticas

### Validação
- URLs validadas com regex antes de salvar
- Regex: `/^https?:\/\/.+/`
- 🟢 **Fonte**: `src/services/url-service.js:4`, `src/services/url-service.js:46-48`

### Variáveis de Ambiente
- Credenciais Firebase em `.env` (não commitadas)
- Prefixo `VITE_` para expor ao frontend
- 🟢 **Fonte**: `specs/SPEC.md:34-37`, `src/services/firebase-config.js:4-8`

🔴 **Gap**: Não há autenticação de usuários (sistema público)
🔴 **Gap**: Não há rate limiting implementado
🔴 **Gap**: Não há sanitização de URLs maliciosas (além de validação http/https)

### Error Handling
- Try/catch em todas operações assíncronas
- Fallback para localStorage em caso de erro Firebase
- Logging estruturado em JSON para erros críticos

🟢 **Fonte**: `src/services/url-service.js:83-88`, `src/services/url-service.js:217-224`

Exemplo de log estruturado:
```javascript
console.error(JSON.stringify({
  level: 'error',
  message: 'Failed to increment click count',
  shortCode,
  error: error.message,
  timestamp: new Date().toISOString(),
  context: 'incrementClickCount'
}))
```
🟢 **Fonte**: `src/services/url-service.js:217-224`

---

## 🚀 Build e Deploy

### Build
```bash
npm run build        # Produção via Vite
npm run preview      # Preview da build
```
🟢 **Fonte**: `package.json:8-9`

### Dev Server
```bash
npm run dev          # Vite dev server (porta 5173)
```
🟢 **Fonte**: `package.json:7`, `playwright.config.js:17`

🟡 **Inferência**: Deploy não configurado (sem scripts de deploy em package.json)
🔴 **Gap**: Não há CI/CD configurado (apenas referência em `playwright.config.js:18`)

---

## 📊 Observabilidade

### Logging
- Console logs estruturados em JSON para erros
- Warnings para fallback localStorage
- Info logs para modo de operação

🟢 **Fonte**: `src/services/url-service.js:217-224`, `firebase-config.js:25,28`

### Métricas
- `clickCount` para cada URL encurtada (básico)
- Incremento atômico via Firebase `runTransaction`

🟢 **Fonte**: `src/services/url-service.js:196-228`

🔴 **Gap**: Não há integração com serviços de analytics (Google Analytics, Mixpanel, etc)
🔴 **Gap**: Não há monitoramento de erros (Sentry, Rollbar, etc)
🔴 **Gap**: Não há tracing distribuído ou APM

---

## 🧩 Dependências Externas

### APIs e Serviços
| Serviço | Propósito | Configuração | Confiança |
|---------|-----------|--------------|-----------|
| Firebase Realtime Database | Armazenamento de URLs | Via SDK, credenciais em .env | 🟢 `firebase-config.js:1-32` |
| localStorage (Browser API) | Fallback de armazenamento | Nativo, sem config | 🟢 `url-service.js:7-26` |

🔴 **Gap**: Não há backup ou export de dados
🔴 **Gap**: Não há sincronização entre localStorage e Firebase (se Firebase volta, dados do localStorage não migram)

---

## 🎯 Funcionalidades Implementadas

| Funcionalidade | Status | Evidência | Confiança |
|----------------|--------|-----------|-----------|
| Encurtar URL | ✅ Implementado | `createShortUrl()` | 🟢 |
| Validação de URL | ✅ Implementado | `isValidUrl()` | 🟢 |
| Deduplicação de URLs | ✅ Implementado | `findExistingUrl()` | 🟢 |
| Histórico ordenado | ✅ Implementado | `getAllUrls()` | 🟢 |
| Redirecionamento | ✅ Implementado | `RedirectHandler` + `getUrlByShortCode()` | 🟢 |
| Contador de cliques | ✅ Implementado | `incrementClickCount()` | 🟢 |
| Copiar link | ✅ Implementado | Botão "Copiar" no Presenter | 🟢 `specs/SPEC.md:100` |
| Estados de loading | ✅ Implementado | idle/loading/success/error | 🟢 `specs/CODE-STANDARDS.md:31` |
| Fallback localStorage | ✅ Implementado | Automático em erro Firebase | 🟢 |
| Testes E2E | ✅ Implementado | Playwright com 2 specs | 🟢 |

---

## 🔴 Funcionalidades Não Implementadas (Gaps)

| Funcionalidade | Impacto | Recomendação |
|----------------|---------|--------------|
| Autenticação de usuários | Médio | Implementar Firebase Auth se necessário controle de acesso |
| Rate limiting | Alto | Adicionar para evitar abuse (especialmente em produção) |
| Custom short codes | Baixo | Permitir usuário escolher shortCode personalizado |
| Analytics avançado | Médio | Integrar Google Analytics ou similar |
| Expiração de links | Baixo | Permitir TTL configurável para URLs |
| QR Code geração | Baixo | Gerar QR code para links curtos |
| Preview de URL | Médio | Mostrar preview da URL antes de encurtar |
| Bulk import/export | Baixo | Importar/exportar URLs em CSV |
| API pública | Médio | Expor API REST para integração externa |
| Error boundaries React | Médio | Adicionar para prevenir crashes completos da UI |

---

## 📝 Notas Adicionais

### Modo Playwright MCP
O projeto está configurado para análise de traces do Playwright via MCP:
- Test results salvos em `test-results/`
- HTML reports em `playwright-report/index.html`
- Traces podem ser analisados para debugging

🟢 **Fonte**: `warmup-project.md:57-60`, `playwright.config.js:11`

### Commits e Versionamento
- Commits: curtos e descritivos (padrão recomendado)
- Versionamento: Não identificado sistema específico (package.json version: 0.0.0)

🟢 **Fonte**: `specs/CODE-STANDARDS.md:40`
🟡 **Inferência**: Projeto em fase inicial (version 0.0.0)

---

## 🎓 Conclusão

### Maturidade do Projeto
**Nível**: MVP Funcional

**Pontos Fortes**:
- Arquitetura limpa (Container/Presenter)
- Fallback robusto (localStorage)
- Testes E2E configurados
- Código bem documentado (JSDoc)
- Padrões de código definidos
- Error handling adequado

**Áreas de Melhoria**:
- Segurança (rate limiting, autenticação)
- Observabilidade (analytics, error tracking)
- Features avançadas (custom codes, expiration, QR codes)
- CI/CD pipeline

### Próximos Passos Recomendados
1. Implementar rate limiting (prevenir abuse)
2. Adicionar analytics (GA ou similar)
3. Configurar CI/CD (GitHub Actions, Vercel, etc)
4. Implementar error boundaries React
5. Adicionar testes unitários (complementar E2E)

---

**Documento gerado em**: 2025-11-10
**Modo de análise**: Automático (exploração de codebase)
**Codebases analisados**: 1 (codebase/web/)
**Recursos analisados**: specs/SPEC.md, specs/CODE-STANDARDS.md
**Arquivos de código analisados**: 15+ arquivos fonte
