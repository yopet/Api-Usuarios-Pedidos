CREATE DATABASE tienda;
USE tienda;

CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100),
    correo VARCHAR(100),
    edad INT,
    activo BOOLEAN,
    fecha_registro DATE,
    telefono VARCHAR(20)
);

CREATE TABLE pedidos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT,
    producto VARCHAR(100),
    cantidad INT,
    precio DECIMAL(10,2),
    fecha_pedido DATE,
    entregado BOOLEAN,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);