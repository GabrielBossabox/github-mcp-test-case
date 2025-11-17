# Schema de Validação (XSD)

Schema XSD para validação de arquivos XML de eval.

## 📋 Arquivo Principal

`eval-schema.xsd` - Define a estrutura válida para arquivos de eval.

## 🏷️ Elementos Definidos

### Elemento Raiz
```xml
<eval id="string" version="string">
```

### Tipos Complexos

- **MetadataType**: Informações do eval
- **TestSuiteType**: Container de test cases
- **TestCaseType**: Definição de um teste
- **AssertionsType**: Container de assertions
- **ExecutionType**: Configurações de execução
- **ReportingType**: Configurações de relatório

### Enumerações

**PriorityType**:
- `low`
- `medium`
- `high`
- `critical`

**AssertionTypeEnum**:
- `equals`
- `not_equals`
- `contains`
- `not_contains`
- `greater_than`
- `less_than`
- `matches_regex`

**ExecutionModeType**:
- `sequential`
- `parallel`

**ReportFormatType**:
- `markdown`
- `json`
- `html`
- `xml`

## ✅ Validação

### Automática
O sistema valida automaticamente ao executar `/run-eval`.

### Manual com xmllint
```bash
xmllint --schema eval-schema.xsd meu-eval.xml --noout
```

### IDE Integration

**VS Code**: Adicione no XML:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<eval xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
      xsi:noNamespaceSchemaLocation="../schemas/eval-schema.xsd">
```

## 🔧 Customização

Para adicionar novos campos:

1. Edite o XSD adicionando o elemento
2. Defina tipo (simpleType ou complexType)
3. Atualize a documentação
4. Teste com arquivo XML exemplo

## 🔗 Relacionados

- [Estrutura XML](../evals/README.md)
- [Exemplo de Eval](../evals/example-word-counter-agent-eval.xml)