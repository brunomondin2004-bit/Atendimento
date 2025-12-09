const express = require("express");
const cors = require("cors");
const db = require("./scripts/db");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// Criar senha
app.post("/api/ticket", (req, res) => {
  const ticket = db.novoTicket(req.body);
  res.json(ticket);
});

// Listar fila
app.get("/api/tickets", (req, res) => {
  res.json(db.listaTickets());
});

// Chamar próxima senha
let ultimaChamada = null;
let chamadasRecentes = [];

app.post("/api/chamar", (req, res) => {
  const fila = db.listaTickets();
  if (fila.length === 0) return res.json({ ok: false });

  const chamado = fila.shift();
  db.salvarLista(fila);

  ultimaChamada = chamado;
  chamadasRecentes.unshift(chamado);
  chamadasRecentes = chamadasRecentes.slice(0, 5);

  res.json({ ok: true, ticket: chamado });
});

// Atualizar painel de TV
app.get("/api/chamadas", (req, res) => {
  res.json({
    atual: ultimaChamada,
    lista: chamadasRecentes
  });
});

// Funcionário – login
app.post("/api/func/login", (req, res) => {
  const { login, senha } = req.body;
  const func = db.loginFuncionario(login, senha);
  if (!func) return res.json({ ok: false });
  res.json({ ok: true, id: func.id, nome: func.nome });
});

// Funcionário – cadastro
app.post("/api/func/cadastro", (req, res) => {
  const novo = db.cadastrarFuncionario(req.body);
  res.json({ ok: true, funcionario: novo });
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});

