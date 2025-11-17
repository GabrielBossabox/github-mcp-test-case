---
name: Warmup Tech Workflow - Geração de Especificação Técnica
description: Workflow para gerar, validar e aprovar especificações técnicas para projetos novos ou existentes
capability: technical_specification
command: /create-warmup-tech
version: "2.0"
---

# Warmup Tech Workflow - Geração de Especificação Técnica

Workflow para gerar, validar e aprovar especificações técnicas para projetos novos ou existentes.

## Metadata

- **Version**: 2.0
- **Start Step**: S0
- **Output Config**:
  - Base Directory: ./output
  - Debug: false

## Agents

Este workflow utiliza os seguintes agents:

- **codebase_explorer_agent** (ID: codebase_explorer_agent)
  - Capability: technical_specification
  - File: `.claude/agents/codebase-explorer-agent.md`

- **tech_spec_discovery_agent** (ID: tech_spec_discovery_agent)
  - Capability: technical_specification
  - File: `.claude/agents/warmup-tech-discovery-agent.md`

- **tech_spec_builder_agent** (ID: tech_spec_builder_agent)
  - Capability: technical_specification
  - File: `.claude/agents/warmup-tech-builder-agent.md`

- **tech_spec_validator_agent** (ID: tech_spec_validator_agent)
  - Capability: technical_specification
  - File: `.claude/agents/warmup-tech-validator-agent.md`

## Execution Modes

Este workflow utiliza dois modos de execução:

### main_context
Steps executados diretamente no contexto atual do workflow, sem criar subprocess. Os steps S0, S1, S2, S6 e S7 utilizam este modo.

### subagent
Steps que invocam subagents do Claude Code em janelas de contexto separadas. Os steps S3, S4 e S5 utilizam este modo.

## Steps

### S0: Ler configurações do warmup-project.md
**Execution**: main_context

Carregar Configurações do Projeto:

1. Verificar se ./warmup-project.md existe, caso contrário ABORTAR
2. Ler front matter (YAML entre --- e ---) e conteúdo markdown:
   - Verificar se status === 'completed' no front matter
   - Se status !== 'completed': ABORTAR com "⚠️ warmup-project.md não está preenchido. Execute o warmup do projeto primeiro."
3. Parsear seções markdown e extrair:
   - Seção "Setup" → "Nome do projeto" → project_name
   - Seção "Setup" → "Estrutura de Diretórios" → "Resources" → resources_directory
   - Seção "Setup" → "Estrutura de Diretórios" → "Codebase" → codebase_base_directories (array, pode ser vazio)
4. Validar: project_name e resources_directory não vazios (sem placeholders {{}})
5. Armazenar em memory: project_name, resources_directory, codebase_base_directories, codebase_count_from_config, config_loaded

Se falhar: ABORTAR com "⚠️ Arquivo warmup-project.md não encontrado ou inválido. Execute o warmup do projeto primeiro."

**Outputs**:
- project_name → memory.project_name
- resources_directory → memory.resources_directory
- codebase_base_directories → memory.codebase_base_directories
- codebase_count_from_config → memory.codebase_count_from_config
- config_loaded → memory.config_loaded

---

### S1: Validar diretório de recursos e tipo
**Execution**: main_context

**Inputs**:
- resources_directory ← memory.resources_directory

Validar recursos do projeto:

1. Verificar se ${memory.resources_directory} existe e contém arquivos válidos (.md, .txt, .pdf)
   - Ignorar: .DS_Store, .git/, etc.
   - Mínimo: 1 arquivo com >100 caracteres
   - Se vazio/inválido: ABORTAR com "⚠️ Diretório de recursos vazio ou sem documentos válidos. Adicione PRD, briefings ou especificações."

2. Buscar product_spec_*.md (OPCIONAL - se encontrado, usar como contexto de negócio primário)
   - Marcar has_product_spec conforme resultado

**Outputs**:
- validation_passed → memory.validation_passed
- has_product_spec → memory.has_product_spec
- error_message → memory.error_message

---

### S2: Verificar presença de codebase e determinar modo (Automático vs Guiado)
**Execution**: main_context

**Inputs**:
- codebase_base_directories ← memory.codebase_base_directories
- codebase_count_from_config ← memory.codebase_count_from_config

Determinar modo de análise (Automático vs Guiado):

1. Se ${memory.codebase_base_directories} vazio:
   - AskUserQuestion: "Nenhum codebase configurado. Projeto realmente sem código?"
     * "Sim (projeto novo)" → guided_mode=true, prosseguir S3
     * "Não (existe mas não configurado)" → ABORTAR "Configure codebases em warmup-project.md na seção Setup → Directory Structure → Codebase"

2. Se codebases disponíveis:
   - Validar cada diretório: existência + arquivos de código (.js, .ts, .py, .rb, .go)
   - Ignorar: node_modules/, .git/, dist/, build/, coverage/
   - Mínimo: 1 arquivo de código por diretório
   - Se inválido: ABORTAR "⚠️ Diretórios de codebase inválidos: [lista]. Verifique caminhos no warmup-project.md"
   - Armazenar: all_codebases, guided_mode=false, codebase_count

**Outputs**:
- guided_mode → memory.guided_mode
- codebase_validation_passed → memory.codebase_validation_passed
- codebase_count → memory.codebase_count
- codebase_error_message → memory.codebase_error_message

---

### S3: Coletar dados técnicos via Codebase Explorer (automático) ou Warmup Tech Discovery (guiado)
**Execution**: subagent

**Inputs**:
- resources_directory ← memory.resources_directory
- codebase_base_directories ← memory.codebase_base_directories
- guided_mode ← memory.guided_mode

**Nota**: Este step não especifica explicitamente o agent no workflow XML. A lógica de roteamento deve determinar qual agent invocar baseado no modo:
- Se guided_mode=true: invocar tech_spec_discovery_agent
- Se guided_mode=false: invocar codebase_explorer_agent

**Outputs**:
- collected_tech_data → memory.collected_tech_data
- confidence_map → memory.confidence_map
- sources_metadata → memory.sources_metadata
- template_coverage → memory.template_coverage
- analysis_metadata → memory.analysis_metadata
- thinking_transparency_metrics → memory.thinking_transparency_metrics

---

### S4: Construir documento warmup_tech.md estruturado a partir de dados coletados
**Execution**: subagent
**Agent**: tech_spec_builder_agent (task: build_tech_spec_document)

**Inputs**:
- collected_tech_data ← memory.collected_tech_data
- confidence_map ← memory.confidence_map
- sources_metadata ← memory.sources_metadata
- template_coverage ← memory.template_coverage

**Outputs**:
- tech_spec_file → memory.tech_spec_file
- generated_tech_spec_content → memory.generated_tech_spec_content

---

### S5: Validar qualidade e completude da especificação técnica gerada
**Execution**: subagent
**Agent**: tech_spec_validator_agent (task: validate_tech_spec)

**Inputs**:
- generated_tech_spec_content ← memory.generated_tech_spec_content
- analysis_metadata ← memory.analysis_metadata
- resources_directory ← memory.resources_directory

**Outputs**:
- validation_report → memory.validation_report
- gap_analysis → memory.gap_analysis
- improvement_suggestions → memory.improvement_suggestions
- readiness_score → memory.readiness_score

---

### S6: Revisão humana e aprovação do Tech Lead (implementação nativa do workflow)
**Execution**: main_context

**Inputs**:
- validation_report ← memory.validation_report
- gap_analysis ← memory.gap_analysis
- improvement_suggestions ← memory.improvement_suggestions
- readiness_score ← memory.readiness_score
- tech_spec_file ← memory.tech_spec_file
- thinking_transparency_metrics ← memory.thinking_transparency_metrics

Revisão humana do Tech Lead:

1. Exibir Executive Summary:
   ```
   # 📊 REVISÃO TÉCNICA - APROVAÇÃO NECESSÁRIA

   Arquivo: ${memory.tech_spec_file}
   Score: ${memory.readiness_score.final}% (${memory.readiness_score.recommendation})

   Breakdown: Completude ${memory.readiness_score.completude}/30, Qualidade ${memory.readiness_score.qualidade}/30, Red Team ${memory.readiness_score.red_team}/25, Template ${memory.readiness_score.template}/15

   Issues Críticos (HIGH): ${gap_analysis HIGH severity}

   ## 🔍 Thinking Transparency

   ### Red Team Thinking Process Applied
   - Total assertions validated: ${memory.thinking_transparency_metrics.red_team_summary.total_assertions_validated || memory.thinking_transparency_metrics.red_team_summary.total_questions_asked}
   - Grep searches executed: ${memory.thinking_transparency_metrics.red_team_summary.grep_searches_executed || 'N/A (modo guiado)'}
   - Source citations provided: ${memory.thinking_transparency_metrics.red_team_summary.source_citations_provided}
   - Confidence classification breakdown:
     * 🟢 Confirmed (with source citation): ${memory.thinking_transparency_metrics.red_team_summary.confidence_breakdown.confirmed_green} items
     * 🟡 Inferred (with logical basis): ${memory.thinking_transparency_metrics.red_team_summary.confidence_breakdown.inferred_yellow} items
     * 🔴 Gaps (documented and marked): ${memory.thinking_transparency_metrics.red_team_summary.confidence_breakdown.gaps_red} items

   ### Thinking Levels Used
   ${if memory.thinking_transparency_metrics.thinking_levels_used.think_basic}
   - think (basic analysis): ${memory.thinking_transparency_metrics.thinking_levels_used.think_basic.count} occurrences - ${memory.thinking_transparency_metrics.thinking_levels_used.think_basic.usage}
   - think hard (gap analysis iteration): ${memory.thinking_transparency_metrics.thinking_levels_used.think_hard.count} occurrences - ${memory.thinking_transparency_metrics.thinking_levels_used.think_hard.usage}
   - think harder (limitation evaluation): ${memory.thinking_transparency_metrics.thinking_levels_used.think_harder.count} occurrences - ${memory.thinking_transparency_metrics.thinking_levels_used.think_harder.usage}
   - ultrathink (critical maximum evaluation): ${memory.thinking_transparency_metrics.thinking_levels_used.ultrathink.count} occurrences - ${memory.thinking_transparency_metrics.thinking_levels_used.ultrathink.usage}
   ${endif}
   ${if memory.thinking_transparency_metrics.thinking_levels_used.red_team_validations}
   - Red Team validations: ${memory.thinking_transparency_metrics.thinking_levels_used.red_team_validations}
   - User interactions: ${memory.thinking_transparency_metrics.thinking_levels_used.user_interactions}
   ${endif}

   ### Validation Summary
   ${if memory.thinking_transparency_metrics.validation_summary.zero_inventions_compliant !== undefined}
   - Zero inventions policy: ${memory.thinking_transparency_metrics.validation_summary.zero_inventions_compliant ? '✅ Compliant' : '❌ Issues found'}
   - All 🟢 have sources: ${memory.thinking_transparency_metrics.validation_summary.all_green_have_sources ? '✅ Yes' : '❌ Some missing'}
   - All 🟡 have logic: ${memory.thinking_transparency_metrics.validation_summary.all_yellow_have_logic ? '✅ Yes' : '❌ Some missing'}
   - All 🔴 documented: ${memory.thinking_transparency_metrics.validation_summary.all_red_documented ? '✅ Yes' : '❌ Some missing'}
   - Conflicts resolved: ${memory.thinking_transparency_metrics.validation_summary.conflicts_resolved}
   ${endif}
   ${if memory.thinking_transparency_metrics.validation_summary.template_coverage}
   - Template coverage: ${memory.thinking_transparency_metrics.validation_summary.template_coverage}
   - All bullets addressed: ${memory.thinking_transparency_metrics.validation_summary.all_bullets_addressed ? '✅ Yes' : '❌ Some missing'}
   - Skipped with justification: ${memory.thinking_transparency_metrics.validation_summary.skipped_with_justification}
   ${endif}
   ```

2. AskUserQuestion "Aprovar especificação técnica para uso?":
   - "Aprovar e finalizar" → tech_lead_decision="approved"
   - "Solicitar ajustes" → tech_lead_decision="needs_revision", coletar revision_feedback
   - "Rejeitar especificação" → tech_lead_decision="rejected", coletar rejection_reason

**Outputs**:
- tech_lead_decision → memory.tech_lead_decision
- revision_feedback → memory.revision_feedback
- rejection_reason → memory.rejection_reason

---

### S7: Apresentar resumo final e arquivo de output
**Execution**: main_context

**Inputs**:
- project_name ← memory.project_name
- resources_directory ← memory.resources_directory
- guided_mode ← memory.guided_mode
- codebase_base_directories ← memory.codebase_base_directories
- codebase_count ← memory.codebase_count
- has_product_spec ← memory.has_product_spec
- tech_spec_file ← memory.tech_spec_file
- readiness_score ← memory.readiness_score
- tech_lead_decision ← memory.tech_lead_decision

Exibir resumo final:

```
✅ Especificação Técnica Concluída

Projeto: ${memory.project_name}
Recursos: ${memory.resources_directory}
${if memory.guided_mode}Modo: Guiado${endif}
${if !memory.guided_mode}Codebases: ${memory.codebase_count}${endif}
${if memory.has_product_spec}Product Spec: Encontrado${endif}

Arquivo: 📄 ${memory.tech_spec_file}

Validação: Red Team (7 etapas), níveis estratégicos de pensamento, classificação tripla (🟢🟡🔴), validação sistemática com Grep${if !memory.guided_mode}, análise multi-codebase (${memory.codebase_count})${endif}

Score: ${memory.readiness_score.final}%
Decisão: ${memory.tech_lead_decision}
```

**Outputs**:
- summary_message → memory.summary_message

---

## Fluxo de Transição (Rules)

- Se S0.status == 'completed' AND memory.config_loaded == false → ERROR: Arquivo warmup-project.md não encontrado ou inválido. Execute warmup primeiro.
- Se S0.status == 'completed' AND memory.config_loaded == true → execute_step S1
- Se S1.status == 'completed' AND memory.validation_passed == false → ERROR: ${memory.error_message}
- Se S1.status == 'completed' AND memory.validation_passed == true → execute_step S2
- Se S2.status == 'completed' AND memory.codebase_error_message != '' → ERROR: ${memory.codebase_error_message}
- Se S2.status == 'completed' → execute_step S3
- Se S3.status == 'completed' → execute_step S4
- Se S4.status == 'completed' → execute_step S5
- Se S5.status == 'completed' → execute_step S6
- Se S6.status == 'completed' AND memory.tech_lead_decision == 'approved' → execute_step S7
- Se S6.status == 'completed' AND memory.tech_lead_decision == 'needs_revision' → execute_step S3
- Se S6.status == 'completed' AND memory.tech_lead_decision == 'rejected' → execute_step S7
- Se S7.status == 'completed' → END

## Final Outputs

- **warmup_tech** ← memory.tech_spec_file (type: file)
- **validation_report** ← memory.validation_report (type: data)
- **tech_lead_decision** ← memory.tech_lead_decision (type: data)
- **summary** ← memory.summary_message (type: data)
