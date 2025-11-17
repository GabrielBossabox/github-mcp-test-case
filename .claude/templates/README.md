# Templates de Relatório

Templates para geração automática de relatórios de eval.

## 📋 Template Principal

**Localização atual**: `.claude/templates/eval-report-template.md` - Template markdown para relatórios.

⚠️ **Nota**: O template foi movido para `.claude/templates/` para integração com o sistema de agentes.

## 📊 Seções do Relatório

### 1. Cabeçalho
- Nome do eval
- Agente testado
- Data de execução
- Autor e versão

### 2. Resumo Executivo
- Total de testes
- Taxa de sucesso
- Tempo de execução
- Breakdown por prioridade

### 3. Resultados dos Testes
Tabela com:
- Nome do teste
- Prioridade
- Resultado (✅/❌)
- Entrada/Saída
- Tempo de execução

### 4. Análise de Falhas
Para cada falha:
- Entrada fornecida
- Resultado esperado
- Resultado obtido
- Assertions que falharam
- Análise da causa

### 5. Métricas de Qualidade

| Métrica | Indicadores |
|---------|------------|
| Taxa de Sucesso | 🟢 ≥90% / 🟡 70-89% / 🔴 <70% |
| Performance | Tempo médio por teste |
| Cobertura | Edge cases cobertos |
| Estabilidade | Testes sem erros |

### 6. Recomendações
- Prioridade alta (urgente)
- Melhorias no agente
- Novos testes sugeridos
- Próximos passos

## 🎨 Customização

### Placeholders Disponíveis

- `[NOME-DO-EVAL]` - Nome do eval
- `[nome-do-agente]` - Agente testado
- `[YYYY-MM-DD]` - Data de execução
- `[X]` - Valores numéricos
- `[X]%` - Porcentagens

### Modificando o Template

1. Edite `.claude/templates/eval-report-template.md`
2. Mantenha os placeholders
3. Adicione/remova seções conforme necessário
4. Teste executando um eval

## 📈 Exemplo de Output

Ver: [example-word-counter-eval-report.md](../reports/example-word-counter-eval-report.md)

## 🔗 Relacionados

- [Estrutura de Evals](../evals/README.md)
- [Comando /run-eval](../command/README.md)