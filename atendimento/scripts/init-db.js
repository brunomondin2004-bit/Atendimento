const fs = require("fs");
const path = require("path");

const file = path.join(__dirname, "..", "data.json");

fs.writeFileSync(
  file,
  JSON.stringify({ tickets: [], contador: 1 }, null, 2)
);

console.log("Banco de dados inicializado!");

