const { test, expect } = require("@playwright/test");

const PORTFOLIO_URL = "https://dreffy-0.github.io/portfolio-frederico/";

test.describe("Portfólio Pessoal — Testes E2E", () => {
  test("CT-01: Deve carregar os projetos iniciais com filtro 'Todos' ativo", async ({
    page,
  }) => {
    // Arrange (Dado)
    await page.goto(PORTFOLIO_URL);

    // Assert (Então)
    const btnTodos = page.getByRole("button", { name: "Todos" });
    const cards = page.locator("#projects-grid .project-card");

    await expect(btnTodos).toHaveClass(/is-active/);
    await expect(cards).toHaveCount(6);
    await expect(page.getByRole("link", { name: /Ver demo/i })).toHaveCount(1);
  });

  test("CT-02: Deve filtrar corretamente pela categoria 'Dados & SQL'", async ({
    page,
  }) => {
    await page.goto(PORTFOLIO_URL);

    // Act (Quando)
    const btnDados = page.getByRole("button", { name: "Dados & SQL" });
    await btnDados.click();

    // Assert (Então)
    const cards = page.locator("#projects-grid .project-card");
    await expect(btnDados).toHaveClass(/is-active/);
    await expect(cards).toHaveCount(2);
    await expect(
      page.getByRole("heading", { name: /Hortifood/i }),
    ).toBeVisible();
  });

  test("CT-03: Deve exibir projeto de QA ao filtrar por 'QA & Testes'", async ({
    page,
  }) => {
    await page.goto(PORTFOLIO_URL);

    const btnQA = page.getByRole("button", { name: "QA & Testes" });
    await btnQA.click();

    const cards = page.locator("#projects-grid .project-card");
    await expect(btnQA).toHaveClass(/is-active/);
    await expect(cards).toHaveCount(1);
    await expect(
      page.getByRole("heading", { name: /Testes Unitários & CI\/CD/i }),
    ).toBeVisible();
  });

  test("CT-04: Deve exibir ano atual no rodapé e links externos seguros", async ({
    page,
  }) => {
    await page.goto(PORTFOLIO_URL);

    const anoAtual = String(new Date().getFullYear());
    await expect(page.locator("#current-year")).toHaveText(anoAtual);

    const linkGitHub = page.locator(".hero__actions a", { hasText: "GitHub" });
    await expect(linkGitHub).toHaveAttribute("rel", /noopener/);
  });
});
