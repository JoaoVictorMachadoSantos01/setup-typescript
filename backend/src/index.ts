import express from "express";
import cors from "cors";

const app = express();
const PORTA = 3000;

app.use(cors());
app.use(express.json());

app.get("/produtos", (req, res) => {
  const produtos = [
    { id: 1, nome: "Teclado", preco: 200 },
    { id: 2, nome: "Mouse", preco: 100 },
    { id: 3, nome: "fodasse", preco: 14400 },
  ];
  res.json(produtos);
});

app.listen(PORTA, () => {
  console.log(`Backend rodando em http://localhost:${PORTA}`);
});
