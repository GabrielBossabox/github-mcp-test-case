# /create-us - US Generation Workflow

Gerar, validar e aprovar User Stories a partir de PRDs ou Story Context

**Capability**: product_management

## Metadata

- **Version**: 1.0
- **Start Step**: S0

## Agents

- **prd_analyzer**: product_management (`.claude/agents/prd-analyzer-agent.md`)
- **us_generator**: product_management (`.claude/agents/us-generator-agent.md`)
- **us_validator**: product_management (`.claude/agents/us-validator-agent.md`)
- **us_review**: product_management (`.claude/agents/us-review-agent.md`)
- **feedback_agent**: feedback (`.claude/agents/feedback-agent.md`)

## Execution Modes

- **main_context**: Executar agent no contexto principal (continuação, mesma janela de contexto). O agente é incorporado e executado no contexto atual, sem criar subprocess.
- **subagent**: Invocar o subagent do Claude Code usando Task tool

## Steps

### S0: Configurar inputs e detectar modo de execução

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
     * Se status === 'completed': registrar para uso nos agentes
   - Se não existe: continuar normalmente (product_warmup é opcional)

2. Configurar modo de execução:
Se memory.classification_result existe: usar MODO Story Memory (ler de memory).
Senão: MODO Manual (solicitar PRD/Product Spec/Warmup Tech via prompts).
Se tech_spec_path vazio ou não fornecido: usar ./warmup-tech.md como default.
Se product_warmup_path vazio: usar ./warmup-product.md como default (se existir).
Validar que pelo menos uma fonte de contexto existe.

**Prompts Interativos**:
- **prd_path** (order: 1, required: false, condition: `!memory.classification_result`)
  ```
  Caminho do arquivo PRD (opcional, Enter para pular):
  ```
- **product_spec_path** (order: 2, required: false, condition: `!memory.classification_result`)
  ```
  Caminho do Product Spec (opcional):
  ```
- **product_warmup_path** (order: 3, required: false, condition: `!memory.classification_result`)
  ```
  Caminho do Product Warmup (default: ./warmup-product.md):
  ```
- **tech_spec_path** (order: 4, required: false, condition: `!memory.classification_result`)
  ```
  Caminho do Warmup Tech (default: ./warmup-tech.md):
  ```

**Outputs**: input_mode (target: memory), prd_path (target: memory), product_spec_path (target: memory), product_warmup_path (target: memory), tech_spec_path (target: memory)

### S1: Analisar contexto e identificar épicos e stories candidatas

**Execution Mode**: `main_context`

**Agent**: prd_analyzer (task: analyze_and_identify_epics)

**Inputs**: input_mode, classification_result, structured_context, warmup_tech, prd, product_spec

**Outputs**: epic_list (target: memory), story_candidates (target: memory)

### S2: Gerar User Stories detalhadas seguindo template

**Execution Mode**: `main_context`

**Agent**: us_generator (task: generate_user_stories)

**Inputs**: epic_list, story_candidates, product_warmup, prd, product_spec, warmup_tech

**Outputs**: generated_stories (target: memory), user_story_files (target: file), traceability_matrix (target: file)

### S3: Validar qualidade e completude das User Stories

**Execution Mode**: `main_context`

**Agent**: us_validator (task: validate_user_stories)

**Inputs**: generated_stories, prd, product_spec, warmup_tech

**Outputs**: validation_results (target: memory)

### S4: Revisão humana e aprovação do Product Manager

**Execution Mode**: `main_context`

**Agent**: us_review (task: request_pm_approval)

**Inputs**: generated_stories, validation_results

**Outputs**: pm_decision (target: memory), pm_feedback (target: memory), capability (target: memory) (default: "product_management"), session_id (target: memory), workflow_summary (target: memory)

### S5: Coletar feedback do usuário

**Execution Mode**: `main_context`

**Agent**: feedback_agent (task: collect_feedback)

**Inputs**: capability, session_id, workflow_summary

**Outputs**: feedback_file (target: memory), feedback_summary (target: memory), feedback_collected (target: memory)

## Fluxo de Transição

S0.completed → execute S1
S1.completed → execute S2
S2.completed → execute S3
S3.completed → execute S4
S4.completed && memory.pm_decision=='needs_revision' → execute S2
S4.completed && memory.pm_decision=='approved' → execute S5
S4.completed && memory.pm_decision=='rejected' → execute S5
S5.completed → end

## Outputs Finais

- **generated_stories** (type: memory): memory.generated_stories
- **validation_results** (type: memory): memory.validation_results
- **pm_decision** (type: memory): memory.pm_decision
- **feedback_collected** (type: boolean): memory.feedback_collected
- **feedback_file** (type: file): memory.feedback_file
- **feedback_summary** (type: string): memory.feedback_summary

## Configuração de Output

- Diretório base: `./implementations`
- Debug: false
