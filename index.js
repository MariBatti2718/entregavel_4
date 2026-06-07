import express from "express";

const port = 8080;
const app = express();

// -------------------------------------------------------------------------------------------
// 1. GET - impares
app.get("/impares/:numeros", (req, res) => {
  const numeros = req.params.numeros.split(",").map((n) => Number(n));

  const impares = numeros.filter((n) => n % 2 !== 0);

  res.send(`<p>Números ímpares: ${impares.join(", ")}</p>`);
});

// -------------------------------------------------------------------------------------------
// 2. GET - por-extenso
app.get("/por-extenso/:numero", (req, res) => {
  const numero = Number(req.params.numero);

  const extenso = [
    "zero",
    "um",
    "dois",
    "três",
    "quatro",
    "cinco",
    "seis",
    "sete",
    "oito",
    "nove",
    "dez",
  ];

  numero >= 0 && numero <= 10 && res.send(`<p>${extenso[numero]}</p>`);

  numero < 0 ||
    (numero > 10 &&
      res.send(`<p>Número fora do intervalo! Use entre 0 e 10.</p>`));
});

// -------------------------------------------------------------------------------------------
// 3. GET - somatório
app.get("/somatorio/:numeros", (req, res) => {
  const numeros = req.params.numeros.split(",").map((n) => Number(n));

  const soma = numeros.reduce((acc, n) => acc + n, 0);

  res.send(`<p>Somatório: ${soma}</p>`);
});

// -------------------------------------------------------------------------------------------
// 4. GET - contar-ate
app.get("/contar-ate/:numero", (req, res) => {
  const numero = Number(req.params.numero);

  const contagem = Array.from({ length: numero }, (_, i) => i + 1);

  res.send(`<p>Contagem: ${contagem.join(", ")}</p>`);
});

// -------------------------------------------------------------------------------------------
// 5. GET - caixa
app.get("/caixa/:cor/:width/:height", (req, res) => {
  const cor = req.params.cor;
  const width = req.params.width;
  const height = req.params.height;

  res.send(`
    <div style="
      background-color: ${cor};
      width: ${width}px;
      height: ${height}px;
    "></div>
  `);
});

app.listen(port, () => console.log("O server tá on!"));
