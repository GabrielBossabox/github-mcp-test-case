# /initiative-start - Story Context Preparation Workflow

Classificar iniciativas e extrair contexto para geração de User Stories

**Capability**: story_generation

## Metadata

- **Version**: 1.0
- **Start Step**: S0

## Agents

- **context_analyzer**: story_generation (`.claude/agents/context-analyzer-agent.md`)

## Execution Modes

- **main_context**: Executar agent no contexto principal (continuação, mesma janela de contexto). O agente é incorporado e executado no contexto atual, sem criar subprocess.
- **subagent**: Invocar o subagent do Claude Code usando Task tool

## Steps

### S0: Configurar inputs, auto-detectar arquivos e validar warmup-tech

**Execution Mode**: `main_context`

**Instruções**:
0. VALIDAÇÃO OBRIGATÓRIA - Warmup Tech Status:
   - Ler o front matter de ./warmup-tech.md
   - Verificar se status === 'completed'
   - Se status !== 'completed': INTERROMPER execução e retornar mensagem: "❌ BLOQUEADO: ./warmup-tech.md não está preenchido (status: {status}). Execute o workflow /create-warmup-tech primeiro."

1. VALIDAÇÃO OPCIONAL - Product Warmup Status:
   - Verificar se ./warmup-product.md existe
   - Se existe:
     * Ler front matter e verificar status
     * Se status !== 'completed': ALERTAR (não bloquear): "⚠️ AVISO: ./warmup-product.md existe mas não está preenchido (status: {status}). Considere executar o workflow de setup de produto."
     * Se status === 'completed': registrar product_warmup_path para uso nos agentes
   - Se não existe: continuar normalmente (product_warmup é opcional)

2. Validar initiative_input_raw (se vazio: prompt, detectar arquivo vs texto)
3. Verificar se existe warmup-tech em ./warmup-tech.md
4. Auto-detectar context files: ./resources, ./output (*.md, *.txt, *.json)
5. SE warmup-tech NÃO encontrado: PERGUNTE ao usuário via UserAnswerTool primeiro se ele deseja criar o Warmup-Tech, se SIM, execute o comando /create-warmup-tech (arquivo .claude/commands/create-warmup-tech.md), se NÃO, encerrar fluxo, WarmupTech é obrigatório.
6. Salvar em memory: initiative_input, level_override, tech_spec_path, tech_spec_found, product_warmup_path, context_files

**Prompts Interativos**:
- **initiative_input** (order: 1, required: true, condition: `!initiative_input_raw`)
  ```
  Informe a iniciativa (texto ou caminho):
  ```
- **generate_tech_spec** (order: 2, condition: `!tech_spec_found`)
  ```
  Warmup-Tech não encontrado. Gerar via /create-warmup-tech? (yes/no):
  ```

**Inputs**: initiative_input_raw, level_flag

**Outputs**: initiative_input (target: memory), level_override (target: memory), tech_spec_path (target: memory), tech_spec_found (target: memory), product_warmup_path (target: memory), context_files (target: memory), generate_tech_spec (target: memory)

### S1: Invocar /create-warmup-tech para gerar Warmup Tech

**Execution Mode**: `subagent`

**Instruções**:
Invoke /create-warmup-tech (NÃO PASSE NENHUM ARGUMENTO AO INVOCAR O COMANDO)
Aguardar conclusão e capturar tech_spec_path gerado

**Outputs**: tech_spec_path (target: memory), tech_spec_validated (target: memory)

### S2: Classificar iniciativa em Atomic/Focused/Wide

**Execution Mode**: `main_context`

**Agent**: context_analyzer (task: classify_initiative)

**Inputs**: initiative_input, product_warmup, context_files, level_override, warmup_tech

**Outputs**: classification_result (target: memory)

### S3: Extrair contexto de negócio baseado na classificação

**Execution Mode**: `main_context`

**Agent**: context_analyzer (task: extract_context)

**Inputs**: classification_result, initiative_input, product_warmup, context_files, tech_spec_path

**Outputs**: structured_context (target: memory), success_message (target: console)

### S4: Invocar us-workflow automaticamente

**Execution Mode**: `main_context`

**Instruções**:
Invoke /create-us

## Fluxo de Transição

S0.completed && memory.tech_spec_found → execute S2
S0.completed && memory.generate_tech_spec=='yes' → execute S1
S0.completed && memory.generate_tech_spec=='no' → error
S1.completed → execute S2
S2.completed → execute S3
S3.completed → execute S4
S4.completed → end

## Outputs Finais

- **classification_result** (type: memory): memory.classification_result
- **structured_context** (type: memory): memory.structured_context
- **tech_spec_path** (type: memory): memory.tech_spec_path
