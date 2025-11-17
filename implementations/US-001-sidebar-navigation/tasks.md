---
us_id: US-001
title: Tasks DoR - Sidebar de Navegação
generated_at: 2025-11-17
total_tasks: 18
coverage_target: ">= 90%"
granularity: intelligent
---

# Tasks DoR - US-001: Sidebar de Navegação

## 📊 Resumo de Tasks

| Categoria | Quantidade | Estimativa Total |
|-----------|------------|------------------|
| Frontend (FE) | 10 tasks | 9.5h |
| Testes E2E | 7 tasks | 4h |
| Documentação | 1 task | 1h |
| **TOTAL** | **18 tasks** | **14.5h** |

---

## 🎯 Frontend - Componente Sidebar

### TASK-001-FE: Criar estrutura base do componente Sidebar

**Descrição**: Criar arquivos base do componente Sidebar seguindo Container/Presenter pattern

**Critérios de Aceitação**:
- [ ] Diretório `codebases/web/src/components/Sidebar/` criado
- [ ] Arquivo `Sidebar.container.jsx` criado com estrutura base
- [ ] Arquivo `Sidebar.presenter.jsx` criado com estrutura base
- [ ] Arquivo `Sidebar.module.css` criado
- [ ] Arquivo `index.js` criado com exports (barrel export)
- [ ] Container importa Presenter corretamente
- [ ] Presenter recebe props do Container

**Estimativa**: 1h

**Dependências**: Nenhuma

**Arquivos**:
- `codebases/web/src/components/Sidebar/Sidebar.container.jsx` [NOVO]
- `codebases/web/src/components/Sidebar/Sidebar.presenter.jsx` [NOVO]
- `codebases/web/src/components/Sidebar/Sidebar.module.css` [NOVO]
- `codebases/web/src/components/Sidebar/index.js` [NOVO]

---

### TASK-002-FE: Implementar gerenciamento de estado no Container

**Descrição**: Implementar estados `isOpen` e `isMobile` no Sidebar Container

**Critérios de Aceitação**:
- [ ] Estado `isOpen` (boolean) inicializado como `false`
- [ ] Estado `isMobile` (boolean) inicializado com `window.innerWidth < 768`
- [ ] Estado atualiza corretamente ao chamar `setIsOpen` e `setIsMobile`
- [ ] PropTypes ou TypeScript types definidos (se aplicável)

**Estimativa**: 0.5h

**Dependências**: TASK-001-FE

**Referência Warmup Tech**: `warmup-tech.md:24-26` (Container/Presenter Pattern)

**Arquivos**:
- `codebases/web/src/components/Sidebar/Sidebar.container.jsx` [MODIFICAR]

---

### TASK-003-FE: Implementar resize listener no Container

**Descrição**: Adicionar event listener para detectar mudanças de viewport e atualizar estado `isMobile`

**Critérios de Aceitação**:
- [ ] `useEffect` com listener `window.addEventListener('resize', ...)`
- [ ] Handler com **debounce de 150ms** para otimizar performance
- [ ] Atualiza `isMobile` quando largura cruza breakpoint 768px
- [ ] Cleanup do listener no `useEffect` return
- [ ] Se mudar de mobile para desktop, fechar sidebar automaticamente

**Estimativa**: 1h

**Dependências**: TASK-002-FE

**Considerações de Performance**: Debounce obrigatório para evitar re-renders excessivos

**Referência Warmup Tech**: `warmup-tech.md:444` (Debounce no resize listener)

**Arquivos**:
- `codebases/web/src/components/Sidebar/Sidebar.container.jsx` [MODIFICAR]

---

### TASK-004-FE: Implementar ESC key listener no Container

**Descrição**: Adicionar event listener para fechar sidebar ao pressionar ESC

**Critérios de Aceitação**:
- [ ] `useEffect` com listener `document.addEventListener('keydown', ...)`
- [ ] Handler verifica se `event.key === 'Escape'`
- [ ] Chama `closeSidebar()` apenas se `isOpen === true`
- [ ] Cleanup do listener no `useEffect` return
- [ ] Listener ativo apenas quando sidebar está aberta (otimização)

**Estimativa**: 0.5h

**Dependências**: TASK-002-FE

**Referência AC**: AC3 (Fechar Sidebar em Mobile)

**Arquivos**:
- `codebases/web/src/components/Sidebar/Sidebar.container.jsx` [MODIFICAR]

---

### TASK-005-FE: Implementar handlers toggleSidebar e closeSidebar

**Descrição**: Criar funções handler para controlar abertura/fechamento da sidebar

**Critérios de Aceitação**:
- [ ] Função `toggleSidebar` inverte estado `isOpen`
- [ ] Função `closeSidebar` seta `isOpen` para `false`
- [ ] Handlers passados como props para Presenter
- [ ] JSDoc adicionado para documentar funções

**Estimativa**: 0.5h

**Dependências**: TASK-002-FE

**Arquivos**:
- `codebases/web/src/components/Sidebar/Sidebar.container.jsx` [MODIFICAR]

---

### TASK-006-FE: Implementar UI do Sidebar Presenter

**Descrição**: Criar JSX do Sidebar com links de navegação usando NavLink

**Critérios de Aceitação**:
- [ ] Wrapper `<nav>` com `role="navigation"` e `aria-label="Menu principal"`
- [ ] `<NavLink>` para rota `/` (Home) com ícone 🏠
- [ ] `<NavLink>` para rota `/historico` (Histórico) com ícone 📋
- [ ] Uso de `className={({ isActive }) => ...}` para destacar rota ativa
- [ ] `aria-current="page"` aplicado ao link ativo
- [ ] `data-testid="sidebar"`, `data-testid="sidebar-link-home"`, `data-testid="sidebar-link-history"`
- [ ] Componente puro (sem side effects)

**Estimativa**: 1.5h

**Dependências**: TASK-001-FE

**Referência AC**: AC1, AC4 (Sidebar Visível, Destaque Rota Ativa)

**Referência Warmup Tech**: `warmup-tech.md:63` (React Router DOM 6.20.0)

**Arquivos**:
- `codebases/web/src/components/Sidebar/Sidebar.presenter.jsx` [MODIFICAR]

---

### TASK-007-FE: Implementar overlay para mobile no Presenter

**Descrição**: Adicionar elemento de overlay escuro que aparece quando sidebar está aberta em mobile

**Critérios de Aceitação**:
- [ ] Elemento `<div>` overlay renderizado condicionalmente (`isMobile && isOpen`)
- [ ] `onClick` chama `onClose` (prop do Container)
- [ ] `data-testid="sidebar-overlay"`
- [ ] Background `rgba(0, 0, 0, 0.5)`
- [ ] `position: fixed`, `inset: 0`, `z-index: 9` (abaixo da sidebar)

**Estimativa**: 0.5h

**Dependências**: TASK-006-FE

**Referência AC**: AC2, AC3 (Sidebar Colapsável, Fechar via Overlay)

**Arquivos**:
- `codebases/web/src/components/Sidebar/Sidebar.presenter.jsx` [MODIFICAR]
- `codebases/web/src/components/Sidebar/Sidebar.module.css` [MODIFICAR]

---

### TASK-008-FE: Estilizar Sidebar com CSS Modules (Desktop)

**Descrição**: Implementar estilos desktop para Sidebar usando CSS Modules

**Critérios de Aceitação**:
- [ ] Largura: `240px`
- [ ] Posição: `position: fixed`, `left: 0`, `top: 0`
- [ ] Altura: `100vh`
- [ ] Background: `#111827` (Cinza Grafite)
- [ ] Padding: `16px`
- [ ] `z-index: 10`
- [ ] Media query `@media (min-width: 768px)` aplicada

**Estimativa**: 1h

**Dependências**: TASK-006-FE

**Referência Design**: Especificação de Design - Layout Desktop

**Referência Warmup Tech**: `warmup-tech.md:332` (Paleta de Cores)

**Arquivos**:
- `codebases/web/src/components/Sidebar/Sidebar.module.css` [MODIFICAR]

---

### TASK-009-FE: Estilizar Sidebar com CSS Modules (Mobile + Animação)

**Descrição**: Implementar estilos mobile com slide-in animation usando CSS Modules

**Critérios de Aceitação**:
- [ ] Largura: `280px`
- [ ] Posição inicial: `left: -280px` (fora da tela)
- [ ] Quando aberta: `left: 0` (classe condicional `.open`)
- [ ] Transição: `transition: left 0.3s ease-in-out`
- [ ] **Usar `transform: translateX()` em vez de `left`** (GPU acceleration)
- [ ] Media query `@media (max-width: 767px)` aplicada
- [ ] Background e demais estilos consistentes com desktop

**Estimativa**: 1.5h

**Dependências**: TASK-008-FE

**Referência Design**: Especificação de Design - Layout Mobile

**Considerações de Performance**: `warmup-tech.md:444` (CSS transforms para animações)

**Arquivos**:
- `codebases/web/src/components/Sidebar/Sidebar.module.css` [MODIFICAR]

---

### TASK-010-FE: Estilizar links de navegação (hover, active, focus)

**Descrição**: Implementar estilos para links com estados hover, active, focus

**Critérios de Aceitação**:
- [ ] Padding: `12px 16px`
- [ ] Border-radius: `8px`
- [ ] Espaçamento entre links: `8px`
- [ ] **Inativo**: Cor texto `#9CA3AF` (cinza claro)
- [ ] **Hover**: Background `#1E293B` (Preto Suave)
- [ ] **Ativo** (`.active`): Background `#7C3AED` (Roxo Primário), cor texto `#FFFFFF`
- [ ] **Focus**: Outline visível de `2px solid #7C3AED`, `outline-offset: 2px`
- [ ] Transição suave: `transition: all 0.2s ease`

**Estimativa**: 1h

**Dependências**: TASK-008-FE

**Referência Design**: Especificação de Design - Links de Navegação

**Referência AC**: AC4, AC5 (Destaque Rota Ativa, Foco Visível)

**Arquivos**:
- `codebases/web/src/components/Sidebar/Sidebar.module.css` [MODIFICAR]

---

## 🔗 Integração com Layout

### TASK-011-FE: Integrar Sidebar no componente Layout

**Descrição**: Importar e renderizar SidebarContainer dentro do Layout

**Critérios de Aceitação**:
- [ ] `import SidebarContainer from '../Sidebar'` no Layout.jsx
- [ ] Sidebar renderizada **antes** do conteúdo principal (Outlet)
- [ ] Não quebrar funcionalidade existente do Layout
- [ ] Sidebar não renderizada na rota `/:shortCode` (redirect handler)

**Estimativa**: 0.5h

**Dependências**: TASK-001-FE a TASK-010-FE (Sidebar completa)

**Referência Warmup Tech**: `warmup-tech.md:96` (Layout como wrapper de rotas)

**Arquivos**:
- `codebases/web/src/components/Layout/Layout.jsx` [MODIFICAR]

---

### TASK-012-FE: Adicionar botão hamburguer no header (mobile only)

**Descrição**: Criar botão hamburguer no header do Layout para abrir sidebar em mobile

**Critérios de Aceitação**:
- [ ] Botão renderizado apenas em mobile (`display: none` em desktop via CSS)
- [ ] Ícone hamburguer: ☰ (ou SVG de 3 linhas horizontais 24x24px)
- [ ] `data-testid="menu-toggle"`
- [ ] `aria-label="Abrir menu"`
- [ ] `aria-expanded` sincronizado com estado `isOpen` da Sidebar
- [ ] `onClick` chama função `toggleSidebar` passada via props ou context
- [ ] Posição: top-right do header

**Estimativa**: 1h

**Dependências**: TASK-011-FE

**Referência AC**: AC2, AC6 (Hamburguer visible, ARIA labels)

**Consideração**: Pode ser necessário usar React Context ou prop drilling para passar `toggleSidebar` do Sidebar para o Layout. Avaliar melhor abordagem.

**Arquivos**:
- `codebases/web/src/components/Layout/Layout.jsx` [MODIFICAR]
- `codebases/web/src/components/Layout/Layout.module.css` [MODIFICAR]

---

### TASK-013-FE: Ajustar margin-left do conteúdo em desktop

**Descrição**: Adicionar margem esquerda no conteúdo principal para não sobrepor a sidebar em desktop

**Critérios de Aceitação**:
- [ ] Wrapper do conteúdo (`<main>` ou similar) tem `margin-left: 240px` em desktop
- [ ] Media query `@media (min-width: 768px)` aplicada
- [ ] `margin-left: 0` em mobile (sidebar sobrepõe via overlay)
- [ ] Conteúdo não sobrepõe sidebar visualmente
- [ ] Transição suave se viewport mudar: `transition: margin-left 0.3s ease`

**Estimativa**: 0.5h

**Dependências**: TASK-011-FE

**Referência Design**: Layout Desktop (sidebar 240px fixa)

**Arquivos**:
- `codebases/web/src/components/Layout/Layout.module.css` [MODIFICAR]

---

## 🧪 Testes E2E - Playwright

### TASK-014-E2E: Criar arquivo de testes e teste de visibilidade desktop

**Descrição**: Criar arquivo `sidebar-navigation.spec.js` e implementar Teste 1 (sidebar visível em desktop)

**Critérios de Aceitação**:
- [ ] Arquivo `tests/e2e/sidebar-navigation.spec.js` criado
- [ ] Teste: "sidebar é visível em desktop"
- [ ] Viewport: `1024x768`
- [ ] Valida visibilidade de: `[data-testid="sidebar"]`, `sidebar-link-home`, `sidebar-link-history`
- [ ] Teste passa sem erros

**Estimativa**: 0.5h

**Dependências**: TASK-001-FE a TASK-013-FE (Frontend completo)

**Referência**: Cenários de Teste E2E - Teste 1

**Arquivos**:
- `codebases/web/tests/e2e/sidebar-navigation.spec.js` [NOVO]

---

### TASK-015-E2E: Teste de sidebar oculta em mobile inicialmente

**Descrição**: Implementar Teste 2 (sidebar oculta em mobile por padrão)

**Critérios de Aceitação**:
- [ ] Teste: "sidebar está oculta inicialmente em mobile"
- [ ] Viewport: `375x667` (iPhone SE)
- [ ] Valida: sidebar `.not.toBeVisible()`
- [ ] Valida: hamburguer `.toBeVisible()`
- [ ] Teste passa sem erros

**Estimativa**: 0.5h

**Dependências**: TASK-014-E2E

**Referência**: Cenários de Teste E2E - Teste 2

**Arquivos**:
- `codebases/web/tests/e2e/sidebar-navigation.spec.js` [MODIFICAR]

---

### TASK-016-E2E: Testes de abrir/fechar sidebar em mobile

**Descrição**: Implementar Testes 3 e 5 (abrir/fechar via hamburguer, overlay, ESC)

**Critérios de Aceitação**:
- [ ] Teste 3: "sidebar abre e fecha em mobile"
  - Clica hamburguer → sidebar visível
  - Clica overlay → sidebar oculta
- [ ] Teste 5: "sidebar fecha ao pressionar ESC"
  - Abre sidebar → pressiona ESC → sidebar oculta
- [ ] Ambos testes passam sem erros

**Estimativa**: 1h

**Dependências**: TASK-015-E2E

**Referência**: Cenários de Teste E2E - Testes 3, 5

**Arquivos**:
- `codebases/web/tests/e2e/sidebar-navigation.spec.js` [MODIFICAR]

---

### TASK-017-E2E: Testes de navegação e rota ativa

**Descrição**: Implementar Teste 4 (navegação via sidebar e destaque de link ativo)

**Critérios de Aceitação**:
- [ ] Teste: "navegação entre páginas funciona"
- [ ] Clica em `sidebar-link-history` → URL muda para `/historico`
- [ ] Link ativo tem classe `.active` (ou equivalente)
- [ ] Navega de volta para Home e valida link ativo
- [ ] Teste passa sem erros

**Estimativa**: 0.5h

**Dependências**: TASK-016-E2E

**Referência**: Cenários de Teste E2E - Teste 4

**Arquivos**:
- `codebases/web/tests/e2e/sidebar-navigation.spec.js` [MODIFICAR]

---

### TASK-018-E2E: Testes de acessibilidade (teclado e ARIA)

**Descrição**: Implementar Testes 6 e 7 (navegação via teclado e atributos ARIA)

**Critérios de Aceitação**:
- [ ] Teste 6: "navegação via teclado funciona"
  - TAB foca primeiro link (home)
  - TAB foca segundo link (history)
  - ENTER navega para rota
- [ ] Teste 7: "sidebar tem atributos ARIA corretos"
  - `role="navigation"`, `aria-label="Menu principal"`
  - Hamburguer: `aria-label="Abrir menu"`, `aria-expanded` correto
- [ ] Ambos testes passam sem erros

**Estimativa**: 1.5h

**Dependências**: TASK-017-E2E

**Referência**: Cenários de Teste E2E - Testes 6, 7

**Referência AC**: AC5, AC6 (Acessibilidade)

**Arquivos**:
- `codebases/web/tests/e2e/sidebar-navigation.spec.js` [MODIFICAR]

---

## 📄 Documentação

### TASK-019-DOC: Atualizar documentação (se solicitado pelo usuário)

**Descrição**: Atualizar README.md ou criar documentação do componente Sidebar (apenas se usuário solicitar)

**Critérios de Aceitação**:
- [ ] **Executar apenas se usuário solicitar explicitamente**
- [ ] Se solicitado: documentar componente Sidebar no README
- [ ] Se solicitado: adicionar screenshots ou GIFs de demonstração
- [ ] Seguir padrão de documentação existente do projeto

**Estimativa**: 1h

**Dependências**: TASK-001-FE a TASK-018-E2E (Todos os demais tasks)

**Nota**: Por padrão, documentação MD só deve ser criada se o usuário pedir.

**Arquivos**:
- `README.md` [MODIFICAR] (condicional)
- `codebases/web/README.md` [MODIFICAR] (condicional)

---

## 📊 Cobertura de Requisitos

### Mapeamento Tasks → Critérios de Aceitação

| AC | Descrição | Tasks que Cobrem |
|----|-----------|------------------|
| **AC1** | Sidebar Visível em Desktop | TASK-006-FE, TASK-008-FE, TASK-011-FE, TASK-014-E2E |
| **AC2** | Sidebar Colapsável em Mobile | TASK-007-FE, TASK-009-FE, TASK-012-FE, TASK-015-E2E |
| **AC3** | Fechar Sidebar em Mobile | TASK-004-FE, TASK-005-FE, TASK-007-FE, TASK-016-E2E |
| **AC4** | Destaque da Rota Ativa | TASK-006-FE, TASK-010-FE, TASK-017-E2E |
| **AC5** | Acessibilidade via Teclado | TASK-010-FE, TASK-018-E2E |
| **AC6** | ARIA Labels e Semântica | TASK-006-FE, TASK-012-FE, TASK-018-E2E |

**Cobertura**: 100% dos critérios de aceitação cobertos

---

## 🔗 Dependências Externas

| Dependência | Versão | Status | Referência |
|-------------|--------|--------|------------|
| `react-router-dom` | 6.20.0 | ✅ Instalado | `warmup-tech.md:63` |
| React | 18.2.0 | ✅ Instalado | `warmup-tech.md:62` |
| Playwright | 1.40.1 | ✅ Instalado | `warmup-tech.md:77` |

---

## 📝 Notas de Implementação

### Ordem de Execução Recomendada

**Grupo 1 - Base (Paralelo possível)**:
- TASK-001-FE (Estrutura base)

**Grupo 2 - Container Logic (Sequencial)**:
1. TASK-002-FE (Estados)
2. TASK-003-FE (Resize listener)
3. TASK-004-FE (ESC listener)
4. TASK-005-FE (Handlers)

**Grupo 3 - Presenter UI (Paralelo com Grupo 2 parcial)**:
1. TASK-006-FE (UI base)
2. TASK-007-FE (Overlay)

**Grupo 4 - Estilos (Sequencial)**:
1. TASK-008-FE (Desktop styles)
2. TASK-009-FE (Mobile + animação)
3. TASK-010-FE (Links styles)

**Grupo 5 - Integração Layout (Sequencial)**:
1. TASK-011-FE (Integrar sidebar)
2. TASK-012-FE (Botão hamburguer)
3. TASK-013-FE (Margin conteúdo)

**Grupo 6 - Testes E2E (Sequencial)**:
1. TASK-014-E2E (Arquivo + teste desktop)
2. TASK-015-E2E (Teste mobile oculto)
3. TASK-016-E2E (Testes abrir/fechar)
4. TASK-017-E2E (Teste navegação)
5. TASK-018-E2E (Testes acessibilidade)

**Grupo 7 - Documentação (Opcional)**:
- TASK-019-DOC (Apenas se solicitado)

### Decisões Técnicas

**1. Gerenciamento de Estado (TASK-012-FE)**:
- **Problema**: Botão hamburguer no Layout precisa acessar `toggleSidebar` do Sidebar Container
- **Opções**:
  - A) Prop drilling (Layout → Sidebar)
  - B) React Context (SidebarContext)
  - C) Lifting state up (Layout gerencia estado)
- **Recomendação**: Opção C (Lifting state up) é mais simples para este caso específico
- **Implementação**: Mover estados `isOpen`/`isMobile` para Layout e passar via props para Sidebar

**2. Performance de Animações (TASK-009-FE)**:
- **Usar `transform: translateX()` em vez de `left`**
- **Motivo**: GPU acceleration, melhor performance
- **Implementação**:
  ```css
  .sidebar { transform: translateX(-100%); }
  .sidebar.open { transform: translateX(0); }
  ```

**3. Ícones (TASK-006-FE, TASK-012-FE)**:
- **Placeholder**: Emojis (🏠, 📋, ☰)
- **Produção**: Considerar migrar para SVG icons (react-icons, heroicons)
- **Decisão final**: Validar com designer/PM antes de implementar

---

## ✅ Definition of Ready - Tasks

Todas as tasks estão DoR:
- [x] Descrição clara e acionável
- [x] Critérios de aceitação definidos
- [x] Estimativa de esforço realizada
- [x] Dependências identificadas
- [x] Arquivos a modificar/criar listados
- [x] Referências a AC, Design Specs, Warmup Tech incluídas

---

**Total de Tasks**: 18 (19 incluindo documentação opcional)
**Estimativa Total**: 14.5h (~2 dias de desenvolvimento)
**Gerado por**: Refinement Task Generator Agent
**Data**: 2025-11-17
