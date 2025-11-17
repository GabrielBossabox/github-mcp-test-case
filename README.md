# AI Framework - Template

Este template fornece um framework completo de agentes e comandos para desenvolvimento de software guiado por IA, desde a concepção até a implementação.

## Fluxo de Trabalho

### 1. Criação de User Stories
```bash
/create-stories-from-initiative
```

**Responsabilidades:**
- Valida ou solicita criação de Warmup Tech (se não existir)
- Classifica a iniciativa (Atomic/Focused/Wide)
- Extrai contexto de negócio estruturado
- Automaticamente invoca `/create-us` para gerar as User Stories

### 2. Refinamento de User Stories
```bash
/refinament <US>
```

**Responsabilidades:**
- Refina a User Story especificada
- Quebra a US em tarefas técnicas detalhadas
- Valida critérios de aceitação
- Prepara as tarefas para implementação

### 3. Implementação
```bash
/implement <US>
```

**Responsabilidades:**
- Implementa as tarefas da User Story refinada
- Executa testes e validações
- Garante conformidade com a especificação técnica

## Estrutura de Diretórios

```
template/
├── .claude/
│   ├── agents/         # Definições de agentes especializados
│   ├── commands/       # Comandos slash disponíveis
│   ├── generators/     # Geradores de código e templates
│   ├── schemas/        # Schemas XSD de validação
│   └── templates/      # Templates de documentos
├── implementations/    # Código implementado
├── logs/              # Logs de execução
├── outputs/           # Artefatos gerados (specs, USs, etc)
└── resources/         # Recursos de entrada (contextos, specs)
```

## Fluxo Completo

1. **Início**: Execute `/create-stories-from-initiative` com sua iniciativa
2. **Warmup Tech**: Se necessário, o comando solicitará criação do warmup tech
3. **User Stories**: As USs são criadas automaticamente via `/create-us`
4. **Refinamento**: Para cada US, execute `/refinament <US>`
5. **Implementação**: Após refinamento, execute `/implement <US>`

## Observações

- Todos os artefatos são salvos na pasta `outputs/`
- Logs de execução ficam disponíveis em `logs/`
- O framework mantém contexto entre os comandos via memory
