# /refinement - Refinement Workflow - DoR Generation

Gera tasks DoR com granularidade inteligente a partir de uma User Story específica. Uso: /refinement <US-CODE>

**Capability**: refinement

## Metadata

- **Version**: 1.0
- **Start Step**: S_WARMUP_VALIDATION

## Agents

- **refinement_config_loader_agent**: refinement (`.claude/agents/refinement-config-loader-agent.md`)
- **refinement_us_scanner_agent**: refinement (`.claude/agents/refinement-us-scanner-agent.md`)
- **refinement_task_generator_agent**: refinement (`.claude/agents/refinement-task-generator-agent.md`)
- **refinement_coverage_checker_agent**: refinement (`.claude/agents/refinement-coverage-checker-agent.md`)
- **feedback_agent**: feedback (`.claude/agents/feedback-agent.md`)

## Execution Modes

- **main_context**: Executar agent no contexto principal (continuação, mesma janela de contexto). O agente é incorporado e executado no contexto atual, sem criar subprocess.
- **subagent**: Invocar o subagent do Claude Code usando Task tool

## Steps

### S_WARMUP_VALIDATION: Validar status dos warmups necessários

**Execution Mode**: `main_context`

**Instruções**:
VALIDAÇÃO DE WARMUPS OBRIGATÓRIA:

1. Validar ./warmup-tech.md:
   - Verificar se o arquivo existe
   - Ler front matter (entre --- e ---)
   - Extrair campo "status"
   - Se status !== 'completed':
     BLOQUEAR execução e retornar mensagem:
     "❌ BLOQUEADO: ./warmup-tech.md não está preenchido (status: {status}).
      Execute o workflow /create-warmup-tech primeiro."
   - Se status === 'completed': prosseguir para validação 2

2. Validar ./warmup-project.md:
   - Verificar se o arquivo existe
   - Ler front matter (entre --- e ---)
   - Extrair campo "status"
   - Se status !== 'completed':
     BLOQUEAR execução e retornar mensagem:
     "❌ BLOQUEADO: ./warmup-project.md não está preenchido (status: {status}).
      Execute o workflow de setup de projeto primeiro."
   - Se status === 'completed': prosseguir para S_INPUT

3. Se ambos validados com sucesso:
   - Registrar validação bem-sucedida
   - Prosseguir para step S_INPUT

**Outputs**: warmups_validated (target: memory.warmups_validated), project_warmup_path (target: memory.project_warmup_path) (default: "./warmup-project.md")

### S_INPUT: Coletar código da User Story

**Execution Mode**: `main_context`

**Prompts Interativos**:
- **us_code** (order: 1, required: true)
  ```
  Código da User Story (ex: US-001, PLD-2)
  ```

**Outputs**: us_code (target: memory.us_code)

### S0: Carregar configuração do warmup-project.xml

**Execution Mode**: `main_context`

**Agent**: refinement_config_loader_agent (task: load_project_config)

**Inputs**: config_file

**Outputs**: implementations_directory (target: memory.implementations_directory), tech_spec_file (target: memory.tech_spec_file), prd_file (target: memory.prd_file), codebase_directories (target: memory.codebase_directories), config_loaded (target: memory.config_loaded), validation_errors (target: memory.validation_errors)

### S1: Localizar User Story específica em implementations/

**Execution Mode**: `main_context`

**Agent**: refinement_us_scanner_agent (task: scan_user_stories)

**Inputs**: implementations_directory, us_code

**Outputs**: us_work_packages (target: memory.us_work_packages), total_us_count (target: memory.total_us_count)

### S2: Gerar tasks DoR (processamento paralelo por US)

**Execution Mode**: `parallel`

**Agent**: refinement_task_generator_agent (task: generate_dor_tasks)

**Inputs**: us_id, us_file, us_directory, tech_spec_file, project_warmup, prd_file, codebase_directories, deep_analysis_mode, previous_gaps

**Outputs**: generated_tasks (target: memory.us_results[${us_id}].tasks), total_tasks_generated (target: memory.us_results[${us_id}].total_tasks)

### S3: Validar cobertura de requirements

**Execution Mode**: `parallel`

**Agent**: refinement_coverage_checker_agent (task: validate_coverage)

**Inputs**: us_id, us_file, generated_tasks

**Outputs**: coverage_percentage (target: memory.us_results[${us_id}].coverage), coverage_status (target: memory.us_results[${us_id}].coverage_status), gaps_identified (target: memory.us_results[${us_id}].gaps), capability (target: memory.capability) (default: "refinement"), session_id (target: memory.session_id), workflow_summary (target: memory.workflow_summary)

### S4: Retry com deep analysis

**Execution Mode**: `parallel`

**Agent**: refinement_task_generator_agent (task: generate_dor_tasks)

**Inputs**: us_id, us_file, us_directory, tech_spec_file, project_warmup, prd_file, codebase_directories, deep_analysis_mode, previous_gaps

**Outputs**: generated_tasks (target: memory.us_results[${us_id}].tasks), retry_count (target: memory.us_results[${us_id}].retry_count)

### S5: Coletar feedback do usuário

**Execution Mode**: `main_context`

**Agent**: feedback_agent (task: collect_feedback)

**Inputs**: capability, session_id, workflow_summary

**Outputs**: feedback_file (target: memory.feedback_file), feedback_summary (target: memory.feedback_summary), feedback_collected (target: memory.feedback_collected)

## Fluxo de Transição

S_WARMUP_VALIDATION.status == 'completed' AND memory.warmups_validated == true → execute_step S_INPUT
S_INPUT.status == 'completed' → execute_step S0
S0.status == 'completed' AND memory.config_loaded == 'success' → execute_step S1
S0.status == 'completed' AND memory.config_loaded == 'failed' → end
S1.status == 'completed' AND memory.total_us_count > 0 → execute_step S2
S1.status == 'completed' AND memory.total_us_count == 0 → end
S2.status == 'completed' → execute_step S3
S3.status == 'completed' AND exists(memory.us_results[*].coverage_status == 'failed' AND memory.us_results[*].retry_count == 0) → execute_step S4
S3.status == 'completed' AND NOT exists(memory.us_results[*].coverage_status == 'failed' AND memory.us_results[*].retry_count == 0) → execute_step S5
S4.status == 'completed' → execute_step S3
S5.status == 'completed' → end

## Outputs Finais

- **us_results** (type: object): memory.us_results
- **total_us_count** (type: number): memory.total_us_count
- **feedback_collected** (type: boolean): memory.feedback_collected
- **feedback_file** (type: file): memory.feedback_file
- **feedback_summary** (type: string): memory.feedback_summary

## Configuração de Output

- Diretório base: `./implementations`
- Debug: false
