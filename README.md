# QA Portfolio Suite — Testes Manuais, API REST & Automação E2E

![QA Automated Tests](https://github.com/Dreffy-0/qa-portfolio-suite/actions/workflows/qa-tests.yml/badge.svg)

Repositório prático de **Garantia de Qualidade (QA)** reunindo documentação de testes manuais em BDD/Gherkin, relatório de bugs padronizado, testes manuais e automatizados de **API REST** e testes **E2E** no navegador com **Playwright** integrados ao **GitHub Actions (CI)**.

---

## 🎯 O que este projeto cobre

### 1. QA Manual & Documentação (`docs/`)

- **[Casos de Teste em BDD/Gherkin](./docs/casos-de-teste.md):** cenários funcionais e casos de borda seguindo o padrão `Dado / Quando / Então`.
- **[Modelo de Relatório de Bug](./docs/bug-report-exemplo.md):** estrutura profissional (padrão Jira/Azure DevOps) com severidade, prioridade, ambiente, passos para reproduzir, resultado esperado vs. obtido e evidências.

### 2. Testes de API REST (`api/` e `tests/api.spec.js`)

API local em Node.js (`api/server.js`) sem dependências externas, testada via **REST Client (`api/testes-api.http`)** e automatizada com **Playwright (`11 testes`)** cobrindo:

- **Funcionais:** operações matemáticas (`/calculadora`) e criação de usuário (`POST /usuario` → `201 Created`).
- **Exploratórios / Negativos:** divisão por zero (`400`), JSON malformado (`400`), método HTTP não permitido (`DELETE /produtos` → `405`) e rota inexistente (`404`).
- **Regressão:** listagem completa e filtro por categoria em `/produtos`.
- **Não-Funcionais & Latência:** validação de tempo de resposta em `/status` (`< 500ms`) e simulação de atraso controlado em `/lento`.

### 3. Automação E2E no Navegador (`tests/portfolio.spec.js`)

**4 testes automatizados** executados em Chromium contra o portfólio publicado em produção ([dreffy-0.github.io/portfolio-frederico](https://dreffy-0.github.io/portfolio-frederico/)), validando:

- Carregamento inicial dos cards e estado ativo dos filtros;
- Filtragem dinâmica por categoria (`Dados & SQL`, `QA & Testes`);
- Atualização automática do ano no rodapé e atributo de segurança `rel="noopener"` em links externos.

### 4. Integração Contínua (`.github/workflows/qa-tests.yml`)

- Pipeline automatizado no **GitHub Actions** a cada `push` ou `pull_request` na branch `main`, com geração e upload do relatório HTML do Playwright.

---

## 🛠️ Tecnologias Utilizadas

- **JavaScript (Node.js)**
- **Playwright Test** (Automação E2E + API)
- **BDD / Gherkin** & **Markdown**
- **REST Client (HTTP)**
- **GitHub Actions (CI)**

---

## ▶️ Como executar localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/Dreffy-0/qa-portfolio-suite.git
   cd qa-portfolio-suite
   ```
2. Instale as dependências e o navegador Chromium:
   ```bash
   npm install
   npx playwright install chromium
   ```
3. Execute toda a suíte (a API local sobe e encerra automaticamente):
   ```bash
   npx playwright test
   ```
4. Abra o relatório visual HTML:
   ```bash
   npx playwright show-report
   ```
