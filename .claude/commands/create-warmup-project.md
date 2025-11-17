# /create-warmup-project - Warmup Project Generation Workflow

Gerar arquivo warmup-project.md através de perguntas estruturadas

**Capability**: project_setup

## Metadata

- **Version**: 1.0
- **Start Step**: S0

## Agents

- **warmup_project_discovery**: project_setup (`.claude/agents/warmup-project-discovery-agent.md`)
- **warmup_project_generator**: project_setup (`.claude/agents/warmup-project-generator-agent.md`)

## Execution Modes

- **main_context**: Executar agent no contexto principal (continuação, mesma janela de contexto). O agente é incorporado e executado no contexto atual, sem criar subprocess.
- **subagent**: Invocar o subagent do Claude Code usando Task tool

## Steps

### S0: Verificar se arquivo existe e solicitar confirmação de sobrescrita

**Execution Mode**: `main_context`

**Instruções**:
**VERIFICAÇÃO DE EXISTÊNCIA DO ARQUIVO**

1. Verificar se arquivo ./warmup-project.md já existe

2. Se o status no arquivo for !== 'completed':
   - Seguir para S1 e ignorar outras etapas de validação

3. Se arquivo EXISTE e status dele for === 'completed' e flag --force NÃO presente:
   - Usar AskUserQuestion para perguntar:
     * Question: "O arquivo warmup-project.md já existe. Deseja sobrescrever?"
     * Header: "Sobrescrever"
     * Options:
       - label: "Sim, sobrescrever", description: "Substituir arquivo existente com nova configuração"
       - label: "Não, cancelar", description: "Manter arquivo atual e finalizar workflow"

4. Se usuário escolher "Não, cancelar":
   - Exibir mensagem: "❌ Operação cancelada. Arquivo existente mantido: ./warmup-project.md"
   - Definir should_abort = true
   - Finalizar workflow (transição para END)

5. Se arquivo NÃO existe OU o status do arquivo for !== 'completed' OU flag --force presente OU usuário confirmou sobrescrita:
   - Definir should_abort = false
   - Prosseguir para S1

6 . Garanta que o arquivo foi gerado na raiz do projeto (./warmup-project.md)

**OUTPUT:**
- overwrite_confirmed: boolean
- should_abort: boolean
- output_path: string (caminho do arquivo a ser gerado)

**Inputs**: force_flag, output_path

**Outputs**: overwrite_confirmed (target: memory), should_abort (target: memory), output_path (target: memory)

### S1: Coletar configurações do projeto via perguntas estruturadas por categorias

**Execution Mode**: `main_context`

**Agent**: warmup_project_discovery (task: discover_project_config)

**Inputs**: template_path

**Outputs**: project_data (target: memory)

### S2: Gerar arquivo warmup-project.md processando template completo

**Execution Mode**: `main_context`

**Agent**: warmup_project_generator (task: generate_warmup_project)

**Inputs**: project_data, template_path, output_path

**Outputs**: warmup_project_file_path (target: memory), validation_status (target: memory)

### S3: Exibir resumo da geração com estatísticas detalhadas

**Execution Mode**: `main_context`

**Instruções**:
**EXIBIR RESUMO DE SUCESSO**

Exibir mensagem formatada:

```
✅ Warmup Project gerado com sucesso!

📄 Arquivo: {warmup_project_file_path}

📊 Resumo da Configuração:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Projeto: {project_data.project_name}
• Descrição: {project_data.project_description (primeiras 60 chars)...}

📈 Estatísticas de Geração:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Placeholders substituídos: {validation_status.placeholders_replaced}
• Seções geradas: {validation_status.sections_generated}
• Tabelas criadas: {validation_status.tables_generated}
• Listas geradas: {validation_status.lists_generated}
• Placeholders restantes: {validation_status.placeholders_remaining}
• Status: {validation_status.valid ? "✅ Válido" : "⚠️ Revisar"}

🎯 Configurações Principais:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Cobertura de testes: {project_data.testing.min_coverage_percentage}%
• Review de PR: {project_data.code_quality.require_pr_review ? "Obrigatório" : "Opcional"}
• Autenticação: {project_data.security.auth_method}
• Log level: {project_data.communication.log_level}

💡 Próximos Passos:
1. Revisar o arquivo gerado
2. Ajustar configurações conforme necessário
3. Executar: /create-warmup-tech (para especificação técnica detalhada)
4. Iniciar desenvolvimento seguindo os guardrails definidos
```

Se validation_status.valid = false:
- Adicionar warning: "⚠️ ATENÇÃO: Arquivo pode conter placeholders não preenchidos ou erros de formatação."
- Listar validation_status.errors se presente

**Inputs**: warmup_project_file_path, validation_status, project_data

**Outputs**: workflow_completed (target: memory)

## Fluxo de Transição

S0.completed && memory.should_abort==true → end
S0.completed && memory.should_abort==false → execute S1
S1.completed → execute S2
S2.completed → execute S3
S3.completed → end

## Outputs Finais

- **warmup_project_file** (type: file): memory.warmup_project_file_path
- **project_data** (type: memory): memory.project_data
- **validation_status** (type: memory): memory.validation_status

## Configuração de Output

- Diretório base: `./`
- Debug: false
