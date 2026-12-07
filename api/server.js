const http = require("node:http");

const PORT = process.env.PORT || 3000;

const produtos = [
  { id: 1, nome: "Camiseta Tech", categoria: "vestuario", preco: 79.9 },
  { id: 2, nome: "Moletom QA", categoria: "vestuario", preco: 189.9 },
  { id: 3, nome: "Teclado Mecânico", categoria: "eletronicos", preco: 349.9 },
  { id: 4, nome: "Mouse Sem Fio", categoria: "eletronicos", preco: 149.9 },
];

// Função auxiliar para enviar qualquer resposta JSON padronizada
function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
  });
  res.end(JSON.stringify(data, null, 2));
}

// Função auxiliar para ler o corpo (body) de requisições POST
function readBody(req) {
  return new Promise((resolve) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => resolve(body));
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const path = url.pathname;
  const method = req.method;

  // 1. GET /calculadora?operacao=divisao&a=10&b=2
  if (path === "/calculadora") {
    if (method !== "GET") {
      return sendJson(res, 405, { erro: "Método não permitido. Utilize GET." });
    }

    const operacao = url.searchParams.get("operacao");
    const a = Number(url.searchParams.get("a"));
    const b = Number(url.searchParams.get("b"));

    if (!operacao || Number.isNaN(a) || Number.isNaN(b)) {
      return sendJson(res, 400, {
        erro: "Informe 'operacao', 'a' e 'b' numéricos válidos.",
      });
    }

    if (operacao === "divisao" && b === 0) {
      return sendJson(res, 400, { erro: "Divisão por zero não é permitida." });
    }

    const operacoes = {
      soma: a + b,
      subtracao: a - b,
      multiplicacao: a * b,
      divisao: a / b,
    };

    if (!(operacao in operacoes)) {
      return sendJson(res, 400, {
        erro: "Operação inválida. Use: soma, subtracao, multiplicacao ou divisao.",
      });
    }

    return sendJson(res, 200, {
      operacao,
      a,
      b,
      resultado: operacoes[operacao],
    });
  }

  // 2. POST /usuario
  if (path === "/usuario") {
    if (method !== "POST") {
      return sendJson(res, 405, {
        erro: "Método não permitido. Utilize POST.",
      });
    }

    const rawBody = await readBody(req);
    let dados;

    // try/catch evita que um JSON quebrado derrube o servidor (retorna 400 limpo)
    try {
      dados = JSON.parse(rawBody);
    } catch {
      return sendJson(res, 400, {
        erro: "JSON malformado. Verifique a sintaxe enviada.",
      });
    }

    if (!dados.nome || !dados.email) {
      return sendJson(res, 400, {
        erro: "Campos obrigatórios ausentes: 'nome' e 'email'.",
      });
    }

    return sendJson(res, 201, {
      id: Date.now(),
      nome: dados.nome,
      email: dados.email,
      mensagem: "Usuário criado com sucesso.",
    });
  }

  // 3. GET /produtos (opcional: ?categoria=vestuario)
  if (path === "/produtos") {
    if (method !== "GET") {
      return sendJson(res, 405, {
        erro: "Método não permitido neste endpoint. Utilize GET.",
      });
    }

    const categoria = url.searchParams.get("categoria");
    const filtrados = categoria
      ? produtos.filter((p) => p.categoria === categoria)
      : produtos;

    return sendJson(res, 200, {
      total: filtrados.length,
      produtos: filtrados,
    });
  }

  // 4. GET /status (teste não-funcional / healthcheck)
  if (path === "/status") {
    return sendJson(res, 200, {
      status: "ok",
      uptimeSegundos: Number(process.uptime().toFixed(2)),
      timestamp: new Date().toISOString(),
    });
  }

  // 5. GET /lento?segundos=5 (teste de latência / timeout)
  if (path === "/lento") {
    const segundos = Math.min(
      Math.max(Number(url.searchParams.get("segundos")) || 5, 1),
      10,
    );

    setTimeout(() => {
      sendJson(res, 200, {
        mensagem: `Resposta entregue após ${segundos} segundo(s).`,
        atrasoSegundos: segundos,
      });
    }, segundos * 1000);
    return;
  }

  // Rota desconhecida
  return sendJson(res, 404, { erro: "Rota não encontrada." });
});

server.listen(PORT, () => {
  console.log(`API de testes QA rodando em http://localhost:${PORT}`);
});
