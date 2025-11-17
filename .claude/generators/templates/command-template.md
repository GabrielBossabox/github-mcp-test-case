# {{workflow.metadata.command}} - {{workflow.metadata.name}}

{{workflow.metadata.description}}

**Capability**: {{workflow.metadata.capability}}

## Execution Modes

- **main_context**: Executar agent no contexto principal (continuação, mesmo contexto)
- **subagent**: Executar agent em nova janela de contexto (subprocess isolado)

## Steps

{{#each workflow.steps.step}}
### {{this.id}}: {{this.description}}

**Execution Mode**: `{{this.execution}}`

{{#if this.agent}}
**Agent**: {{this.agent.ref}} (task: {{this.agent.task}})
{{else if this.agent_ref}}
**Agent**: {{this.agent_ref}} (task: {{this.task_ref}})
{{/if}}

{{#if this.instruction}}
**Instruções**:
{{this.instruction}}
{{/if}}

{{#if this.inputs}}
{{#if this.inputs.in}}
**Inputs**: {{#each this.inputs.in}}{{this.name}}{{#unless @last}}, {{/unless}}{{/each}}
{{else if this.inputs.input}}
**Inputs**: {{#each this.inputs.input}}{{this.name}}{{#unless @last}}, {{/unless}}{{/each}}
{{/if}}
{{/if}}

{{#if this.outputs}}
{{#if this.outputs.out}}
**Outputs**: {{#each this.outputs.out}}{{this.name}}{{#unless @last}}, {{/unless}}{{/each}}
{{else if this.outputs.output}}
**Outputs**: {{#each this.outputs.output}}{{this.name}}{{#unless @last}}, {{/unless}}{{/each}}
{{/if}}
{{/if}}

{{/each}}

## Fluxo de Transição

{{#each workflow.rules.rule}}
{{#if this.if}}
{{this.if}} → {{this.action}}{{#if this.step}} {{this.step}}{{/if}}
{{else}}
{{this.condition}} → {{this.action}}{{#if this.params}} {{this.params.step}}{{/if}}
{{/if}}
{{/each}}

## Outputs Finais

{{#each workflow.final_outputs.out}}
- **{{this.name}}**: {{this.from}}
{{/each}}
{{#each workflow.final_outputs.output}}
- **{{this.name}}**: {{this.source}}
{{/each}}

{{#if workflow.output_config}}
## Configuração de Output

- Diretório base: `{{workflow.output_config.base_directory}}`
{{/if}}

{{#if workflow.workflow_config.context_warning}}
## Avisos

{{workflow.workflow_config.context_warning.message}}
{{/if}}
