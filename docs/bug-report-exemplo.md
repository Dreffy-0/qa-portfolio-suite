# Relatório de Bug - Exemplo padrão QA

## BUG-01 — [API /calculadora] Divisão por zero retorna HTTP 500 sem mensagem tratada

- **Severidade:** Alta (erro não tratado no servidor / exceção exposta)
- **Prioridade:** Alta (Impacta estabilidade e experiência do consumidor da API)
- **Status:** Aberto
- **Ambiente:** API Local (https://localhost:3000) · Windows 11 · VS Code REST Client / Postman

### Pré-condições

- Servidor da API em execução localmente na porta `3000`.

### Passos para reproduzir

1. Abrir o cliente HTTP (Postman ou REST Client).
2. Configurar uma requisição `GET` para `/calculadora?operacao=divisao&a=10&b=0`
3. Enviar a requisição e observar o código HTTP e o corpo JSON retornado.

### Resultado Esperado

- A API deve validar o divisor antes de calcular e retornar status **`400 Bad Request`** com mensagem amigável:

```json
{ "erro": "Divisão por zero não é permitida." }
```

### Resultado Obtido

- A API retorna status **`500 Internal Server Error`** (ou `Infinity` sem validação), sem mensagem de erro estruturada em JSON.

### Evidências / Observações

- Comportamento reproduzível em 100% das tentativas (`10 / 0`, `0 / 0`, `-5 / 0`).
- **Sugestão de teste de regressão:** após a correção, adicionar teste automatizado garantindo `status === 400` para `b === 0`.
