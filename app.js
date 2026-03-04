const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());
app.use(express.static("public"));

const db = mysql.createConnection({
    host: "db",
    user: "root",
    password: "1234",
    database: "tienda"
});

db.connect(err => {
    if (err) {
        console.error("Error conexión:", err);
    } else {
        console.log("Conectado a MySQL");
    }
});

app.post("/usuarios", (req, res) => {
    const { nombre, correo, edad, activo, fecha_registro, telefono } = req.body;

    const sql = "INSERT INTO usuarios (nombre, correo, edad, activo, fecha_registro, telefono) VALUES (?, ?, ?, ?, ?, ?)";

    db.query(sql, [nombre, correo, edad, activo, fecha_registro, telefono], (err, result) => {
        if (err) return res.send(err);
        res.send("Usuario agregado");
    });
});

app.post("/pedidos", (req, res) => {
    const { usuario_id, producto, cantidad, precio, fecha_pedido, entregado } = req.body;

    const sql = `
        INSERT INTO pedidos 
        (usuario_id, producto, cantidad, precio, fecha_pedido, entregado)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [usuario_id, producto, cantidad, precio, fecha_pedido, entregado],
    (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ mensaje: "Pedido insertado correctamente" });
    });
});

app.get("/usuarios", (req, res) => {
    db.query("SELECT * FROM usuarios", (err, results) => {
        if (err) return res.send(err);
        res.json(results);
    });
});
app.get("/pedidos", (req, res) => {
    db.query("SELECT * FROM pedidos", (err, results) => {
        if (err) return res.send(err);
        res.json(results);
    });
});

app.get("/usuarios/:id", (req, res) => {
    const { id } = req.params;
    db.query("SELECT * FROM usuarios WHERE id = ?", [id], (err, results) => {
        if (err) return res.status(500).send(err);
        if (results.length === 0) return res.status(404).send("Usuario no encontrado");
        res.json(results[0]);
    });
});

app.put("/usuarios/:id", (req, res) => {
    const { id } = req.params;
    const { nombre, correo, edad, activo, fecha_registro, telefono } = req.body;
    const sql = "UPDATE usuarios SET nombre = ?, correo = ?, edad = ?, activo = ?, fecha_registro = ?, telefono = ? WHERE id = ?";
    db.query(sql, [nombre, correo, edad, activo, fecha_registro, telefono, id], (err, result) => {
        if (err) return res.status(500).send(err);
        if (result.affectedRows === 0) return res.status(404).send("Usuario no encontrado");
        res.send("Usuario actualizado");
    });
});

app.delete("/usuarios/:id", (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM usuarios WHERE id = ?", [id], (err, result) => {
        if (err) return res.status(500).send(err);
        if (result.affectedRows === 0) return res.status(404).send("Usuario no encontrado");
        res.send("Usuario eliminado");
    });
});

app.get("/pedidos/:id", (req, res) => {
    const { id } = req.params;
    db.query("SELECT * FROM pedidos WHERE id = ?", [id], (err, results) => {
        if (err) return res.status(500).send(err);
        if (results.length === 0) return res.status(404).send("Pedido no encontrado");
        res.json(results[0]);
    });
});

app.put("/pedidos/:id", (req, res) => {
    const { id } = req.params;
    const { usuario_id, producto, cantidad, precio, fecha_pedido, entregado } = req.body;
    const sql = "UPDATE pedidos SET usuario_id = ?, producto = ?, cantidad = ?, precio = ?, fecha_pedido = ?, entregado = ? WHERE id = ?";
    db.query(sql, [usuario_id, producto, cantidad, precio, fecha_pedido, entregado, id], (err, result) => {
        if (err) return res.status(500).send(err);
        if (result.affectedRows === 0) return res.status(404).send("Pedido no encontrado");
        res.send("Pedido actualizado");
    });
});

app.delete("/pedidos/:id", (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM pedidos WHERE id = ?", [id], (err, result) => {
        if (err) return res.status(500).send(err);
        if (result.affectedRows === 0) return res.status(404).send("Pedido no encontrado");
        res.send("Pedido eliminado");
    });
});

app.get("/usuarios/:id/pedidos", (req, res) => {
    const { id } = req.params;
    db.query("SELECT * FROM pedidos WHERE usuario_id = ?", [id], (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

app.listen(3000, () => {
    console.log("Servidor en puerto 3000");
});