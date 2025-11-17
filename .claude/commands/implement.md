# implement - SWE Workflow - Multi-Task US Support (TDAID)

Executa User Stories completas com TDAID (Test-Driven AI Development): Planning→Red→Green→Validate, análise de dependências e execução otimizada para LLMs

**Capability**: swe

## Metadata

- **Version**: 2.0
- **Start Step**: S_WARMUP_VALIDATION

## Agents

- **us_planner_agent**: swe (`.claude/agents/us-planner-agent.md`)
- **planner_agent**: swe (`.claude/agents/planner-agent.md`)
- **uiux_agent**: swe (`.claude/agents/uiux-agent.md`)
- **coder_be_agent**: swe (`.claude/agents/coder-be-agent.md`)
- **coder_fe_agent**: swe (`.claude/agents/coder-fe-agent.md`)
- **code_quality_gate_agent**: swe (`.claude/agents/code-quality-gate-agent.md`)
- **qa_integration_agent**: swe (`.claude/agents/qa-integration-agent.md`)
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
   - Se status === 'completed': prosseguir para S0

3. Se ambos validados com sucesso:
   - Registrar validação bem-sucedida
   - Prosseguir para step S0

**Outputs**: warmups_validated (target: memory.warmups_validated)

### S0: Planejar execução da User Story completa

**Execution Mode**: `main_context`

**Agent**: us_planner_agent (task: plan_us_execution)

**Inputs**: us_id, implementations_dir

**Outputs**: execution_plan (target: memory.execution_plan), task_groups (target: memory.task_groups), current_group_index (target: memory.current_group_index), us_file (target: memory.us_file), total_tasks (target: memory.total_tasks)

### S1: Selecionar próxima(s) task(s) para executar

**Execution Mode**: `main_context`

**Instruções**:
Controlar execução sequencial de grupos:
1. Verificar memory.current_group_index e memory.task_groups
2. Se current_group_index &lt; total:
   - Pegar grupo atual do array task_groups
   - Ler primeira task do grupo (objeto com number, type, name, path)
   - Preparar current_task com campos: {id, type, name, file: path_completo}
   - Incrementar current_group_index
   - Marcar has_tasks_to_process = true
3. Se current_group_index >= total: marcar all_tasks_completed = true
Tasks do mesmo grupo executam em paralelo, grupos executam em série.

**Outputs**: current_task (target: memory.current_task), has_tasks_to_process (target: memory.has_tasks_to_process), all_tasks_completed (target: memory.all_tasks_completed)

### S2: Gerar plano de implementação detalhado

**Execution Mode**: `main_context`

**Agent**: planner_agent (task: generate_implementation_plan)

**Inputs**: warmuptech, project_warmup, task, user_story

**Outputs**: plan (target: memory.plan), plan_summary (target: memory.plan_summary)

### S3: Validar ou planejar UI/UX para Frontend

**Execution Mode**: `main_context`

**Agent**: uiux_agent (task: validate_or_plan_uiux)

**Inputs**: warmuptech, user_story, task, plan_summary

**Outputs**: uiux_status (target: memory.uiux_status)

### S4: Implementar backend com TDAID (4 fases: Planning, Red, Green, Validate)

**Execution Mode**: `main_context`

**Agent**: coder_be_agent (task: implement_backend)

**Inputs**: warmup_tech, project_warmup, approved_plan, backend_repo

**Outputs**: pr_url (target: memory.pr_url), modified_artifacts (target: memory.modified_artifacts)

### S5: Implementar frontend com TDAID (4 fases: Planning, Red, Green, Validate)

**Execution Mode**: `main_context`

**Agent**: coder_fe_agent (task: implement_frontend)

**Inputs**: warmup_tech, project_warmup, approved_plan, frontend_repo

**Outputs**: pr_url (target: memory.pr_url), modified_artifacts (target: memory.modified_artifacts)

### S6: FASE 3 VALIDATE: Validações automáticas de qualidade (lint, SAST, testes, build, performance)

**Execution Mode**: `main_context`

**Agent**: code_quality_gate_agent (task: validate_code)

**Inputs**: warmup_tech, project_warmup, pr_url, modified_artifacts

**Outputs**: quality_status (target: memory.quality_status), user_choice (target: memory.user_choice)

### S7: Executar integração QA completa (test cases + E2E automation)

**Execution Mode**: `main_context`

**Agent**: qa_integration_agent (task: integrate_qa_testing)

**Inputs**: user_story_path, us_id, project_root, modified_artifacts

**Outputs**: qa_test_cases (target: memory.qa_test_cases), qa_scenarios_summary (target: memory.qa_scenarios_summary), qa_automation_results (target: memory.qa_automation_results)

### S8: Consolidar resultados de todas as tasks

**Execution Mode**: `main_context`

**Instruções**:
Gerar relatório consolidado final:
1. Coletar resultados de todas as tasks (memory.task_execution_results)
2. Calcular estatísticas (total, sucesso, falhas, taxa de sucesso)
3. Listar PRs criados (agrupados por BE/FE)
4. Identificar problemas (tasks falhadas, quality gates)
5. Incluir resultados QA (test cases, automation, cobertura)
6. Gerar arquivo consolidado em ./output/swe/consolidation/
7. Apresentar resumo visual com links dos PRs e relatório QA

**Outputs**: all_prs (target: memory.all_prs), success_rate (target: memory.success_rate), capability (target: memory.capability) (default: "swe"), session_id (target: memory.session_id), workflow_summary (target: memory.workflow_summary)

### S9: Coletar feedback do usuário

**Execution Mode**: `main_context`

**Agent**: feedback_agent (task: collect_feedback)

**Inputs**: capability, session_id, workflow_summary

**Outputs**: feedback_file (target: memory.feedback_file), feedback_summary (target: memory.feedback_summary), feedback_collected (target: memory.feedback_collected)

## Fluxo de Transição

S_WARMUP_VALIDATION.status == 'completed' AND memory.warmups_validated == true → execute_step S0
S0.status == 'completed' → execute_step S1
S1.status == 'completed' AND memory.has_tasks_to_process == true → execute_step S2
S1.status == 'completed' AND memory.all_tasks_completed == true → execute_step S7
S2.status == 'completed' AND memory.current_task.type == 'FE' → execute_step S3
S2.status == 'completed' AND memory.current_task.type == 'BE' → execute_step S4
S3.status == 'completed' AND memory.uiux_status == 'adjustments' → execute_step S2
S3.status == 'completed' AND memory.uiux_status != 'adjustments' → execute_step S5
S4.status == 'completed' → execute_step S6
S5.status == 'completed' → execute_step S6
S6.status == 'completed' AND memory.quality_status == 'passed' → execute_step S1
S6.status == 'completed' AND memory.user_choice == 'continue' → execute_step S1
S6.status == 'completed' AND memory.user_choice == 'replan' → execute_step S2
S6.status == 'completed' AND memory.user_choice == 'reimplement_be' → execute_step S4
S6.status == 'completed' AND memory.user_choice == 'reimplement_fe' → execute_step S5
S7.status == 'completed' → execute_step S8
S8.status == 'completed' → execute_step S9
S9.status == 'completed' → end

## Outputs Finais

- **execution_plan** (type: string): memory.execution_plan
- **all_prs** (type: array): memory.all_prs
- **success_rate** (type: number): memory.success_rate
- **pr_url** (type: string): memory.pr_url
- **feedback_collected** (type: boolean): memory.feedback_collected
- **feedback_file** (type: file): memory.feedback_file
- **feedback_summary** (type: string): memory.feedback_summary

## Configuração de Output

- Diretório base: `./output`
- Debug: false
