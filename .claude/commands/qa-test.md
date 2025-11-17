# qa-test - QA Testing Workflow - Test Cases E2E e Automação

Gera test cases E2E e automação Playwright para User Stories

**Capability**: qa_testing

## Metadata

- **Version**: 1.0
- **Start Step**: S_WARMUP_VALIDATION

## Agents

- **test_case_agent**: qa_testing (`.claude/agents/test-case-agent.md`)
- **e2e_automation_agent**: qa_testing (`.claude/agents/e2e-automation-agent.md`)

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

**Outputs**: warmups_validated (target: memory.warmups_validated), tech_spec_path (target: memory.tech_spec_path) (default: "./warmup-tech.md"), project_warmup_path (target: memory.project_warmup_path) (default: "./warmup-project.md")

### S0: Coletar inputs da User Story

**Execution Mode**: `main_context`

**Instruções**:
Coletar e validar: user_story_file, us_id, generate_automation (opcional, default=false).
                Extrair US ID do arquivo se não fornecido. Validar que arquivo existe e não está vazio.

**Prompts Interativos**:
- **user_story** (order: 1, required: true)
  ```
  Caminho do arquivo da User Story (.md):
  ```
- **us_id** (order: 2, required: true)
  ```
  ID da User Story (ex: US-1.1):
  ```
- **generate_automation** (order: 3, required: false)
  ```
  Gerar automação Playwright? (sim/não):
  ```

**Outputs**: user_story_path (target: memory.user_story_path), us_id (target: memory.us_id), generate_automation (target: memory.generate_automation)

### S1: Gerar test cases E2E Given-When-Then

**Execution Mode**: `main_context`

**Agent**: test_case_agent (task: generate_test_cases)

**Inputs**: warmup_tech, project_warmup, user_story, us_id

**Outputs**: test_cases_content (target: memory.test_cases_content), scenarios_summary (target: memory.scenarios_summary)

### S2: Gerar automação Playwright se solicitado

**Execution Mode**: `main_context`

**Agent**: e2e_automation_agent (task: automate_e2e_tests)

**Inputs**: warmup_tech, project_warmup, test_cases_file, us_id, project_root

**Outputs**: automated_tests (target: memory.automated_tests), test_execution_report (target: memory.test_execution_report)

### S3: Apresentar resumo final

**Execution Mode**: `main_context`

**Instruções**:
Exibir ao usuário:
                - Test cases gerados: total, happy_paths, edge_cases, error_handling, coverage%
                - Se automação: testes gerados, passed, failed, execution_time_ms
                - Arquivos salvos em output/qa/

**Inputs**: us_id, scenarios_summary, test_execution_report

## Fluxo de Transição

S_WARMUP_VALIDATION.status == 'completed' AND memory.warmups_validated == true → execute_step S_WARMUP_VALIDATION
S0.status == 'completed' → execute_step S0
S1.status == 'completed' AND memory.generate_automation == true → execute_step S1
S1.status == 'completed' AND memory.generate_automation == false → execute_step S1
S2.status == 'completed' → execute_step S2
S3.status == 'completed' → end

## Outputs Finais

- **test_cases** (type: memory): memory.test_cases_content
- **scenarios_summary** (type: memory): memory.scenarios_summary
- **automation_report** (type: memory): memory.test_execution_report

## Configuração de Output

- Diretório base: `../../output/qa`
- Debug: false
