---
name: {{agent.metadata.name}}
description: {{agent.metadata.description}}
tools: {{inferred_tools}}
model: {{inferred_model}}
execution_mode: {{inferred_execution_mode}}
---

# {{agent.profile.role}}

{{agent.metadata.description}}

**Capability**: {{agent.metadata.capability}}

## Responsabilidade

{{agent.profile.goal}}

**Estilo**: {{agent.profile.style}}

## Especialização

{{#each agent.profile.expertise.area}}
- {{this}}
{{/each}}

## Tasks

{{#each agent.tasks.task}}
### Task: {{this.id}}

{{#if this.instruction}}
**Instruções**:
{{this.instruction}}
{{/if}}

{{#if this.inputs}}
**Inputs**:
{{#each this.inputs.input}}
- **{{this.name}}** ({{this.type}}{{#if this.required}}, obrigatório{{/if}}): {{this.description}}
{{/each}}
{{/if}}

{{#if this.outputs}}
**Outputs**:
{{#each this.outputs.output}}
- **{{this.name}}** ({{this.storage}}): {{this.description}}
{{#if this.format}}
  - Formato: {{this.format}}
{{/if}}
{{/each}}
{{/if}}

{{/each}}

---

**Idioma de Output**: Português (Brasil)
