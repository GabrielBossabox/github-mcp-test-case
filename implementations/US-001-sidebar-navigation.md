---
id: US-001
epic_id: EPIC-001
title: Sidebar de Navegação com Links para Páginas
status: draft
priority: HIGH
complexity: MEDIUM
created_at: 2025-11-17
updated_at: 2025-11-17
assigned_to: null
---

# US-001: Sidebar de Navegação com Links para Páginas

## 📋 Informações Básicas

**Épico**: EPIC-001 - Navegação e Experiência do Usuário
**Prioridade**: Alta
**Complexidade**: Média
**Status**: Draft

---

## 👤 User Story

**Como** usuário da aplicação de encurtamento de URLs
**Quero** ter um menu lateral (sidebar) com links para navegar entre as páginas da aplicação
**Para que** eu possa acessar rapidamente diferentes seções sem precisar usar a barra de endereços ou voltar à página inicial

---

## 🎯 Critérios de Aceitação

### AC1: Sidebar Visível em Desktop
**Dado** que estou acessando a aplicação em um dispositivo desktop (largura >= 768px)
**Quando** a página carregar
**Então** devo ver um menu lateral fixo no lado esquerdo da tela
**E** o menu deve exibir links para "Home" (/) e "Histórico" (/historico)
**E** o link da página atual deve estar visualmente destacado

### AC2: Sidebar Colapsável em Mobile
**Dado** que estou acessando a aplicação em um dispositivo mobile (largura < 768px)
**Quando** a página carregar
**Então** o menu lateral deve estar oculto por padrão
**E** devo ver um ícone de menu hamburguer no header
**Quando** clico no ícone hamburguer
**Então** o menu lateral deve deslizar para dentro da tela
**E** deve haver um overlay escuro sobre o conteúdo principal

### AC3: Fechar Sidebar em Mobile
**Dado** que o menu lateral está aberto em mobile
**Quando** clico em um link de navegação
**Então** o menu deve fechar automaticamente
**E** a navegação deve ocorrer
**OU**
**Quando** clico no overlay escuro
**Então** o menu deve fechar sem navegação
**OU**
**Quando** pressiono a tecla ESC
**Então** o menu deve fechar

### AC4: Destaque da Rota Ativa
**Dado** que estou em qualquer página da aplicação
**Quando** visualizo o menu lateral
**Então** o link correspondente à página atual deve ter estilo diferenciado
**E** deve usar a cor primária (#7C3AED) para indicar a rota ativa

### AC5: Acessibilidade via Teclado
**Dado** que estou navegando usando apenas o teclado
**Quando** pressiono TAB
**Então** devo conseguir navegar entre os links do menu
**E** cada link deve ter foco visível
**Quando** pressiono ENTER em um link focado
**Então** a navegação deve ocorrer

### AC6: ARIA Labels e Semântica
**Dado** que estou usando um leitor de tela
**Quando** o menu lateral é renderizado
**Então** ele deve ter role="navigation"
**E** deve ter aria-label="Menu principal"
**E** o botão hamburguer deve ter aria-label="Abrir menu"
**E** quando o menu está aberto, deve ter aria-expanded="true"

---

## 🎨 Especificação de Design

### Layout Desktop (>= 768px)
- **Largura**: 240px
- **Posição**: Fixa à esquerda
- **Fundo**: Cinza Grafite (#111827)
- **Altura**: 100vh (tela inteira)
- **Padding**: 16px
- **Z-index**: 10

### Layout Mobile (< 768px)
- **Largura**: 280px
- **Posição**: Fixed, fora da tela por padrão (left: -280px)
- **Transição**: 0.3s ease-in-out
- **Overlay**: rgba(0, 0, 0, 0.5)
- **Botão Hamburguer**: 24x24px, top-right do header

### Links de Navegação
- **Espaçamento**: 8px entre links
- **Padding**: 12px 16px
- **Border-radius**: 8px
- **Hover**: Background #1E293B (Preto Suave)
- **Ativo**: Background #7C3AED (Roxo Primário), cor texto #FFFFFF
- **Inativo**: Cor texto #9CA3AF (cinza claro)

### Ícones
- Home: 🏠 (ou ícone SVG equivalente)
- Histórico: 📋 (ou ícone SVG equivalente)
- Hamburguer: ☰ (três linhas horizontais)

---

## 🛠️ Especificação Técnica

### Componentes a Criar/Modificar

#### 1. Sidebar Component (Novo)
**Localização**: `codebases/web/src/components/Sidebar/`

**Arquivos**:
- `Sidebar.container.jsx` - Gerencia estado (aberto/fechado)
- `Sidebar.presenter.jsx` - UI pura
- `Sidebar.module.css` - Estilos CSS Modules

**Container Responsabilidades**:
```javascript
// Estados
const [isOpen, setIsOpen] = useState(false)
const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

// Efeitos
useEffect(() => {
  // Listener para resize
  // Listener para ESC key
  // Cleanup
}, [])

// Handlers
const toggleSidebar = () => setIsOpen(!isOpen)
const closeSidebar = () => setIsOpen(false)
```

**Presenter Props**:
```javascript
{
  isOpen: boolean,
  isMobile: boolean,
  onToggle: () => void,
  onClose: () => void
}
```

#### 2. Layout Component (Modificar)
**Localização**: `codebases/web/src/components/Layout/`

**Mudanças**:
- Importar e incluir `SidebarContainer`
- Adicionar botão hamburguer no header (mobile only)
- Ajustar margin-left do conteúdo em desktop (240px)

#### 3. Navegação (React Router)
**Usar**: `<NavLink>` do React Router DOM

**Motivo**: Aplica automaticamente classe `.active` na rota atual

**Exemplo**:
```javascript
<NavLink
  to="/"
  className={({ isActive }) => isActive ? styles.active : styles.link}
  aria-current={isActive ? "page" : undefined}
>
  Home
</NavLink>
```

---

## 🧪 Cenários de Teste E2E

### Teste 1: Sidebar Visível em Desktop
```javascript
// tests/e2e/sidebar-navigation.spec.js
test('sidebar é visível em desktop', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 })
  await page.goto('/')

  const sidebar = page.locator('[data-testid="sidebar"]')
  await expect(sidebar).toBeVisible()

  const homeLink = page.locator('[data-testid="sidebar-link-home"]')
  const historyLink = page.locator('[data-testid="sidebar-link-history"]')

  await expect(homeLink).toBeVisible()
  await expect(historyLink).toBeVisible()
})
```

### Teste 2: Sidebar Oculta em Mobile (Inicialmente)
```javascript
test('sidebar está oculta inicialmente em mobile', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 })
  await page.goto('/')

  const sidebar = page.locator('[data-testid="sidebar"]')
  await expect(sidebar).not.toBeVisible()

  const hamburguer = page.locator('[data-testid="menu-toggle"]')
  await expect(hamburguer).toBeVisible()
})
```

### Teste 3: Abrir/Fechar Sidebar em Mobile
```javascript
test('sidebar abre e fecha em mobile', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 })
  await page.goto('/')

  const hamburguer = page.locator('[data-testid="menu-toggle"]')
  const sidebar = page.locator('[data-testid="sidebar"]')

  // Abrir
  await hamburguer.click()
  await expect(sidebar).toBeVisible()

  // Fechar via overlay
  const overlay = page.locator('[data-testid="sidebar-overlay"]')
  await overlay.click()
  await expect(sidebar).not.toBeVisible()
})
```

### Teste 4: Navegação via Sidebar
```javascript
test('navegação entre páginas funciona', async ({ page }) => {
  await page.goto('/')

  const historyLink = page.locator('[data-testid="sidebar-link-history"]')
  await historyLink.click()

  await expect(page).toHaveURL('/historico')

  // Verificar link ativo
  await expect(historyLink).toHaveClass(/active/)
})
```

### Teste 5: Fechar Sidebar com ESC
```javascript
test('sidebar fecha ao pressionar ESC', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 })
  await page.goto('/')

  const hamburguer = page.locator('[data-testid="menu-toggle"]')
  const sidebar = page.locator('[data-testid="sidebar"]')

  await hamburguer.click()
  await expect(sidebar).toBeVisible()

  await page.keyboard.press('Escape')
  await expect(sidebar).not.toBeVisible()
})
```

### Teste 6: Acessibilidade via Teclado
```javascript
test('navegação via teclado funciona', async ({ page }) => {
  await page.goto('/')

  // Foco no primeiro link
  await page.keyboard.press('Tab')
  const homeLink = page.locator('[data-testid="sidebar-link-home"]')
  await expect(homeLink).toBeFocused()

  // Navegar para próximo link
  await page.keyboard.press('Tab')
  const historyLink = page.locator('[data-testid="sidebar-link-history"]')
  await expect(historyLink).toBeFocused()

  // Ativar link com Enter
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL('/historico')
})
```

### Teste 7: ARIA Attributes
```javascript
test('sidebar tem atributos ARIA corretos', async ({ page }) => {
  await page.goto('/')

  const sidebar = page.locator('[data-testid="sidebar"]')
  await expect(sidebar).toHaveAttribute('role', 'navigation')
  await expect(sidebar).toHaveAttribute('aria-label', 'Menu principal')

  // Mobile: verificar botão hamburguer
  await page.setViewportSize({ width: 375, height: 667 })
  const hamburguer = page.locator('[data-testid="menu-toggle"]')
  await expect(hamburguer).toHaveAttribute('aria-label', 'Abrir menu')
  await expect(hamburguer).toHaveAttribute('aria-expanded', 'false')

  await hamburguer.click()
  await expect(hamburguer).toHaveAttribute('aria-expanded', 'true')
})
```

---

## 📦 Estrutura de Arquivos

```
codebases/web/
├── src/
│   ├── components/
│   │   ├── Sidebar/
│   │   │   ├── Sidebar.container.jsx       # [NOVO]
│   │   │   ├── Sidebar.presenter.jsx       # [NOVO]
│   │   │   ├── Sidebar.module.css          # [NOVO]
│   │   │   └── index.js                    # [NOVO] Export barrel
│   │   └── Layout/
│   │       ├── Layout.jsx                   # [MODIFICAR] Integrar Sidebar
│   │       └── Layout.module.css            # [MODIFICAR] Ajustar margins
├── tests/
│   └── e2e/
│       └── sidebar-navigation.spec.js       # [NOVO]
```

---

## 🔗 Dependências

### Externas
- `react-router-dom` (já instalado v6.20.0)
  - Usar `NavLink` para links com destaque automático

### Internas
- Layout component (modificação)
- App.jsx (sem modificação, apenas referência de rotas)

---

## 🚀 Tarefas de Implementação

### Frontend (React)
- [ ] **TASK-001-FE**: Criar componente Sidebar (Container + Presenter)
  - Implementar estado isOpen/isMobile
  - Listeners de resize e ESC key
  - Handlers toggleSidebar/closeSidebar

- [ ] **TASK-002-FE**: Estilizar Sidebar com CSS Modules
  - Layout desktop (fixed 240px)
  - Layout mobile (slide-in animation)
  - Links (hover, active states)
  - Overlay para mobile

- [ ] **TASK-003-FE**: Integrar Sidebar no Layout
  - Adicionar SidebarContainer ao Layout
  - Botão hamburguer no header (mobile)
  - Ajustar margin-left do conteúdo (desktop)

### Testes E2E
- [ ] **TASK-004-E2E**: Criar testes Playwright para Sidebar
  - Visibilidade desktop/mobile
  - Abrir/fechar em mobile
  - Navegação entre rotas
  - Fechar com ESC
  - Navegação via teclado
  - Validação de ARIA attributes

### Documentação
- [ ] **TASK-005-DOC**: Atualizar README (se solicitado)
  - Documentar novo componente Sidebar
  - Screenshots/GIFs (se aplicável)

---

## 📊 Estimativa de Esforço

| Tarefa | Esforço | Tipo |
|--------|---------|------|
| TASK-001-FE | 4h | Desenvolvimento |
| TASK-002-FE | 3h | Estilização |
| TASK-003-FE | 2h | Integração |
| TASK-004-E2E | 4h | Testes |
| TASK-005-DOC | 1h | Documentação |
| **TOTAL** | **14h** | - |

**Estimativa Total**: 14 horas (~2 dias de desenvolvimento)

---

## ✅ Definition of Ready (DoR)

- [x] User Story escrita no formato "Como... Quero... Para que..."
- [x] Critérios de aceitação definidos e mensuráveis
- [x] Especificação de design fornecida (cores, espaçamentos, breakpoints)
- [x] Especificação técnica detalhada (componentes, estados, props)
- [x] Cenários de teste E2E documentados
- [x] Dependências identificadas (react-router-dom)
- [x] Estimativa de esforço realizada
- [x] Prioridade definida (ALTA)

---

## ✅ Definition of Done (DoD)

- [ ] Código implementado seguindo Container/Presenter pattern
- [ ] Sidebar funcional em desktop (visível, navegação OK)
- [ ] Sidebar funcional em mobile (hamburguer, slide-in, overlay)
- [ ] Links destacam rota ativa corretamente
- [ ] Navegação via teclado funciona (TAB, ENTER)
- [ ] Fechar sidebar com ESC funciona
- [ ] Atributos ARIA corretos (role, aria-label, aria-expanded)
- [ ] CSS Modules aplicado (sem estilos globais)
- [ ] Todos os testes E2E passando (7 cenários)
- [ ] Código revisado (code review aprovado)
- [ ] ESLint/Prettier sem erros
- [ ] Build de produção sem warnings
- [ ] Integrado ao branch main (PR aprovado e merged)

---

## 🔍 Rastreabilidade

**Fonte de Requisito**: Iniciativa "menu lateral com links para outras páginas da aplicação"
**Warmup Tech**: `./warmup-tech.md` (status: completed)
**Classificação**: ATOMIC (HIGH confidence)
**Épico**: EPIC-001 - Navegação e Experiência do Usuário

---

## 📝 Notas Adicionais

### Considerações de Acessibilidade
- Sempre testar com leitores de tela (NVDA, JAWS, VoiceOver)
- Garantir contraste mínimo de 4.5:1 para textos
- Foco visível deve ter outline de pelo menos 2px

### Considerações de Performance
- Usar CSS transforms para animações (GPU acceleration)
- Evitar re-renders desnecessários (React.memo se necessário)
- Debounce no listener de resize

### Considerações de UX
- Transição suave ao abrir/fechar (0.3s)
- Feedback visual claro ao hover/focus
- Estado persistente do menu em mobile (fechar após navegação)

### Melhorias Futuras (Fora do Escopo)
- Sidebar minimizada (ícones only) em desktop
- Temas claro/escuro
- Customização de links via configuração
- Animação de ícones (hamburguer → X)

---

**Última Atualização**: 2025-11-17
**Autor**: Context Analyzer + US Generator Agents
**Revisão PM**: Pendente
