const express = require("express");
const fs = require("fs");
const app = express();
const port = process.env.PORT || 5000;

// Carrega o JSON uma vez
const data = JSON.parse(fs.readFileSync("DirtyWords.json", "utf8"));
const words = data.RECORDS.map(item => item.word.toLowerCase());

app.get("/check", (req, res) => {
  const word = req.query.word;

  if (!word) {
    return res.json({ error: "Parâmetro 'word' é obrigatório" });
  }

  const exists = words.includes(word.toLowerCase());

  return res.json({ result: exists });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`API rodando na porta ${port}`);
});