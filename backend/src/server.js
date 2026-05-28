const app = require("./app");

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

server.on("error", (error) => {
  console.error("Erro ao iniciar servidor:", error);
  process.exit(1);
});
