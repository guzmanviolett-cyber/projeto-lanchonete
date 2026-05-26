const express = require("express");
const router = express.Router();

let pedidos = require("../data/pedidos.json");

router.get("/", (req,res) => {
    const novoPedido = {
        id: pedidos.length + 1,
        cliente: req.body.cliente,
        itens: req.body.itens,
        total: req.body.total
    };

    pedidos.push(novoPedido);

    res.status(201).json({
        mensagem:"Pedido realizado com sucesso!",
        pedido: novoPedido
    });
});

module.exports = router;