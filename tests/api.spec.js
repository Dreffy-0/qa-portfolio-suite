const { test, expect } = require("@playwright/test");

const API_URL = "http://localhost:3000";

test.describe("API REST Local — Suíte de Testes QA", () => {
  test("[Funcional] GET /calculadora deve dividir corretamente", async ({
    request,
  }) => {
    const response = await request.get(
      `${API_URL}/calculadora?operacao=divisao&a=10&b=2`,
    );
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.resultado).toBe(5);
  });

  test("[Funcional] GET /calculadora deve multiplicar corretamente", async ({
    request,
  }) => {
    const response = await request.get(
      `${API_URL}/calculadora?operacao=multiplicacao&a=6&b=7`,
    );
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.resultado).toBe(42);
  });

  test("[Negativo] GET /calculadora deve retornar 400 na divisão por zero", async ({
    request,
  }) => {
    const response = await request.get(
      `${API_URL}/calculadora?operacao=divisao&a=10&b=0`,
    );
    const body = await response.json();

    expect(response.status()).toBe(400);
    expect(body.erro ?? body.error).toBeTruthy();
  });

  test("[Funcional] POST /usuario deve criar usuário válido (201)", async ({
    request,
  }) => {
    const response = await request.post(`${API_URL}/usuario`, {
      data: { nome: "Frederico Augusto", email: "frederico@exemplo.com" },
    });
    const body = await response.json();

    expect(response.status()).toBe(201);
    expect(body.id).toBeTruthy();
    expect(body.nome).toBe("Frederico Augusto");
  });

  test("[Exploratório] POST /usuario deve retornar 400 para JSON malformado", async ({
    request,
  }) => {
    const response = await request.post(`${API_URL}/usuario`, {
      headers: { "Content-Type": "application/json" },
      data: '{ "nome": "Frederico", email_sem_aspas: true }',
    });

    expect(response.status()).toBe(400);
  });

  test("[Exploratório] DELETE /produtos deve retornar 405 Method Not Allowed", async ({
    request,
  }) => {
    const response = await request.delete(`${API_URL}/produtos`);

    expect(response.status()).toBe(405);
  });

  test("[Regressão] GET /produtos deve listar os 4 produtos cadastrados", async ({
    request,
  }) => {
    const response = await request.get(`${API_URL}/produtos`);
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.total).toBe(4);
    expect(body.produtos).toHaveLength(4);
  });

  test("[Regressão] GET /produtos?categoria=vestuario deve retornar 2 itens", async ({
    request,
  }) => {
    const response = await request.get(
      `${API_URL}/produtos?categoria=vestuario`,
    );
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.total).toBe(2);
  });

  test("[Não-Funcional] GET /status deve responder 200 em menos de 500ms", async ({
    request,
  }) => {
    const inicio = Date.now();
    const response = await request.get(`${API_URL}/status`);
    const duracaoMs = Date.now() - inicio;
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.status).toBe("ok");
    expect(duracaoMs).toBeLessThan(500);
  });

  test("[Latência] GET /lento?segundos=2 deve respeitar atraso mínimo de 2s", async ({
    request,
  }) => {
    const inicio = Date.now();
    const response = await request.get(`${API_URL}/lento?segundos=2`);
    const duracaoMs = Date.now() - inicio;

    expect(response.status()).toBe(200);
    expect(duracaoMs).toBeGreaterThanOrEqual(1900);
  });

  test("[Negativo] Rota inexistente deve retornar 404 Not Found", async ({
    request,
  }) => {
    const response = await request.get(`${API_URL}/rota-inexistente`);

    expect(response.status()).toBe(404);
  });
});
