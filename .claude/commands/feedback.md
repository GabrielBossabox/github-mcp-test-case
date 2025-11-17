# feedback - Workflow de Coleta de Feedback

Workflow independente para coletar feedback do usuário após a execução da capacidade

**Capability**: feedback

## Metadata

- **Version**: 1.0
- **Start Step**: F1

## Agents

- **feedback_agent**: feedback (`.claude/agents/feedback-agent.md`)

## Execution Modes

- **main_context**: Executar agent no contexto principal (continuação, mesma janela de contexto). O agente é incorporado e executado no contexto atual, sem criar subprocess.
- **subagent**: Invocar o subagent do Claude Code usando Task tool

## Steps

### F1: Perguntar ao usuário se deseja fornecer feedback

**Execution Mode**: `main_context`

**Agent**: feedback_agent (task: ask_for_feedback)

**Inputs**: capability, workflow_summary

**Outputs**: user_wants_feedback (target: memory.user_wants_feedback)

### F2: Coletar feedback estruturado do usuário

**Execution Mode**: `main_context`

**Agent**: feedback_agent (task: collect_feedback)

**Inputs**: capability, session_id, workflow_summary

**Outputs**: feedback_file (target: file), feedback_summary (target: memory.feedback_summary)

## Fluxo de Transição

F1.status == 'completed' AND memory.user_wants_feedback == true → execute_step F2
F1.status == 'completed' AND memory.user_wants_feedback == false → end
F2.status == 'completed' → end

## Outputs Finais

- **feedback_file** (type: file): F2.feedback_file
- **feedback_collected** (type: boolean): memory.user_wants_feedback

## Configuração de Output

- Diretório base: `./logs/feedback`
- Debug: false
