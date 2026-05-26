const express = require("express");
const cors = require("cors");

const produtosRoutes = require("./routes/produtos");
const pedidosRoutes = require("./routes/pedidos");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/produtos", produtosRoutes);
app.use("/pedidos", pedidosRoutes);

const PORT = 3000;

app.listen(PORT,() => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});