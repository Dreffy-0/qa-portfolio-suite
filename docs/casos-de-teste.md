# Casos de Teste — Portfólio Pessoal (v1.0)

**URL ALvo:** https://dreffy-0.github.io/portfolio-frederico/
**Responsável:** Frederico Augusto

---

## CT-01 — Carregamento inicial dos projetos (Caminho Feliz)

- **Tipo:** Funcional (Smoke Test)
- **Prioridade:** Alta

```gherkin
Funcionalidade: Listagem e filtro de projetos no portfólio
  Cenário: Exibir todos os projetos ao abrir a página
    Dado que o usuário acessa a URL "https://dreffy-0.github.io/portfolio-frederico/"
    Quando a página termina de carregar
    Então o botão de filtro deve exibir 5 cards de projetos
    E apenas o card "SpaceApp - Galeria espacial" deve exibir o link "Ver demo"
```

## CT-02 — Filtrar projetos pela categoria "Dados & SQL"

- **Tipo:** Funcional
- **Prioridade:** Alta

```gherkin
Funcionalidade: Filtro de projetos no portfólio
  Cenário: Exibir apenas os projetos relacionados a skill "Banco de Dados"
    Dado que o usuário está na página de projetos
    Quando for selecionado o botão "Dados & SQL"
    Então o botão muda de cor, indicando estar ativo
    E exatamente um card com o nome "Hortifood - Sistema Full Stack" é exibido
```

## CT-03 — Filtrar projetos pela categoria "QA & Testes"

- **Tipo:** Caso de borda
- **Prioridade:** Média

```gherkin
Funcionalidade: Filtro de projetos no portfólio
  Cenário: Exibir apenas os projetos relacionados a skill "QA & Suporte técnico"
    Dado que o usuário está na página de projetos
    Quando for selecionado o botão "QA & Testes"
    Então deve exibir 0 cards
    E a mensagem "Novos projetos desta categoria estão em desenvolvimento — em breve por aqui!" deve ser exibida
```
