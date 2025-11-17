---
status: completed
version: 1.0.0
last_updated: 2025-11-10
jira_integration:
    enabled: true
    project_key: "SCRUM"
    default_issue_type: "Story"
---

# Configuração do Projeto - Encurtador de URL

## Setup

### Nome do projeto
Encurtador de URL - SPA em React + Firebase

### Estrutura de Diretórios

#### Resources
specs/

#### codebases
- codebases/web/

### Tipo de Projeto
- [x] Projeto existente com codebases
- [ ] Projeto novo sem código

## Informações Adicionais

### Descrição
Sistema de encurtamento de URLs construído como SPA (Single Page Application) usando React + Firebase, com testes E2E automatizados em Playwright.

### Documentação Disponível
- `specs/SPEC.md` - Especificação técnica completa
- `specs/CODE-STANDARDS.md` - Padrões de código e arquitetura
- `specs/TEST-CASES-CLICK-COUNTER.md` - Casos de teste
- Resultados de execução de testes disponíveis em specs/

### Estrutura do codebases
```
codebases/
└── web/              # Aplicação React (Vite)
    ├── src/          # Código fonte
    ├── tests/        # Testes E2E Playwright
    └── package.json  # Dependências e scripts
```

### Ferramentas e Tecnologias
- Frontend: React + Vite
- Backend: Firebase (Realtime Database)
- Testes: Playwright (E2E)
- Build: Vite

### Comando de Testes
```bash
npm run test:e2e:trace
```

### Observações
- Projeto configurado com Playwright MCP para análise de traces
- Test results salvos em `test-results/`
- Reports em `playwright-report/index.html`
