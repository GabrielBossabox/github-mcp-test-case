# /create-warmup-product - Warmup Product Generation Workflow

Gerar arquivo warmup-product.md através de perguntas interativas

**Capability**: project_setup

## Metadata

- **Version**: 1.0
- **Start Step**: S0

## Agents

- **warmup_product_discovery**: project_setup (`.claude/agents/warmup-product-discovery-agent.md`)
- **warmup_product_generator**: project_setup (`.claude/agents/warmup-product-generator-agent.md`)

## Execution Modes

- **main_context**: Executar agent no contexto principal (continuação, mesma janela de contexto). O agente é incorporado e executado no contexto atual, sem criar subprocess.
- **subagent**: Invocar o subagent do Claude Code usando Task tool

## Steps

### S0: Verificar se arquivo existe e solicitar confirmação de sobrescrita

**Execution Mode**: `main_context`

**Instruções**:
**VERIFICAÇÃO DE EXISTÊNCIA DO ARQUIVO**

1. Verificar se arquivo ./warmup-product.md já existe

2. Se o status no arquivo for !== 'completed':
   - Seguir para S1 e ignorar outras etapas de validação

3. Se arquivo EXISTE e o status dele for === 'completed' e a flag --force NÃO presente:
   - Usar AskUserQuestion para perguntar:
     * Question: "O arquivo warmup-product.md já existe. Deseja sobrescrever?"
     * Header: "Sobrescrever"
     * Options:
       - label: "Sim, sobrescrever", description: "Substituir arquivo existente com nova configuração"
       - label: "Não, cancelar", description: "Manter arquivo atual e finalizar workflow"

4. Se usuário escolher "Não, cancelar":
   - Exibir mensagem: "❌ Operação cancelada. Arquivo existente mantido: ./warmup-product.md"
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

### S1: Coletar informações do produto via perguntas interativas

**Execution Mode**: `main_context`

**Agent**: warmup_product_discovery (task: discover_product_info)

**Inputs**: template_path

**Outputs**: product_data (target: memory)

### S2: Gerar arquivo warmup-product.md com dados coletados

**Execution Mode**: `main_context`

**Agent**: warmup_product_generator (task: generate_warmup_product)

**Inputs**: product_data, template_path, output_path

**Outputs**: warmup_product_file_path (target: memory), validation_status (target: memory)

### S3: Exibir resumo da geração

**Execution Mode**: `main_context`

**Instruções**:
**EXIBIR RESUMO DE SUCESSO**

Exibir mensagem formatada:

```
✅ Warmup Product gerado com sucesso!

📄 Arquivo: {warmup_product_file_path}

📊 Resumo:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Produto: {product_data.product_description (primeiras 50 chars)...}
• Funcionalidades: {validation_status.features_count}
• Placeholders restantes: {validation_status.placeholders_remaining}
• Status: {validation_status.valid ? "✅ Válido" : "⚠️ Revisar"}

💡 Próximos Passos:
1. Revisar o arquivo gerado
2. Executar: /create-warmup-project (para configurar o projeto)
3. Executar: /create-warmup-tech (para especificação técnica)
```

Se validation_status.valid = false:
- Adicionar warning: "⚠️ ATENÇÃO: Arquivo pode conter placeholders não preenchidos. Revisar manualmente."

**Inputs**: warmup_product_file_path, validation_status, product_data

**Outputs**: workflow_completed (target: memory)

## Fluxo de Transição

S0.completed && memory.should_abort==true → end
S0.completed && memory.should_abort==false → execute S1
S1.completed → execute S2
S2.completed → execute S3
S3.completed → end

## Outputs Finais

- **warmup_product_file** (type: file): memory.warmup_product_file_path
- **product_data** (type: memory): memory.product_data

## Configuração de Output

- Diretório base: `./`
- Debug: false
