# API de Usuarios y Pedidos

Una API RESTful sencilla para gestionar usuarios y sus pedidos, completamente containerizada con Docker para un despliegue y desarrollo sencillos.

## Características

*   Gestión completa de usuarios (CRUD).
*   Gestión completa de pedidos (CRUD).
*   Entorno de desarrollo listo para usar con Docker y Docker Compose.
*   Base de datos MySQL preconfigurada e inicializada con un esquema básico.

## Prerrequisitos

Asegúrate de tener instalados los siguientes programas en tu sistema:

*   [Docker](https://www.docker.com/get-started)
*   [Docker Compose](https://docs.docker.com/compose/install/)

## Instalación y Puesta en Marcha

1.  **Clona el repositorio (si aún no lo has hecho):**
    ```bash
    git clone <URL-DEL-REPOSITORIO>
    cd Api-Usuarios-Pedidos
    ```

2.  **Levanta los servicios con Docker Compose:**
    Ejecuta el siguiente comando en la raíz del proyecto. Esto construirá la imagen de la aplicación Node.js y levantará los contenedores de la aplicación y la base de datos.

    ```bash
    docker-compose up -d --build
    ```

    *   La API estará disponible en `http://localhost:3000`.
    *   La base de datos MySQL estará accesible en el puerto `3306` de tu máquina local.

3.  **Para detener los servicios:**
    Para detener y eliminar los contenedores, redes y volúmenes creados, ejecuta:
    ```bash
    docker-compose down
    ```

## Base de Datos

El servicio utiliza una base de datos MySQL. La configuración se encuentra en `docker-compose.yml` y el esquema inicial en `init.sql`.

*   **Host:** `localhost` (para conectar desde tu máquina) o `db` (para conectar desde el contenedor de la app).
*   **Puerto:** `3306`
*   **Usuario:** `root`
*   **Contraseña:** `1234` (definida en `docker-compose.yml`)
*   **Nombre de la Base de Datos:** `tienda`

### Esquema de la Base de Datos

El script `init.sql` crea la base de datos `tienda` con las siguientes tablas:

#### `usuarios`
```sql
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100),
    correo VARCHAR(100),
    edad INT,
    activo BOOLEAN,
    fecha_registro DATE,
    telefono VARCHAR(20)
);
```

#### `pedidos`
```sql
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
```

## Endpoints de la API (Ejemplos)

A continuación se muestran los posibles endpoints que la API debería exponer para interactuar con los recursos.

### Usuarios (`/usuarios`)

*   `GET /usuarios`: Obtiene una lista de todos los usuarios.
*   `GET /usuarios/:id`: Obtiene un usuario específico por su ID.
*   `POST /usuarios`: Crea un nuevo usuario.
*   `PUT /usuarios/:id`: Actualiza un usuario existente.
*   `DELETE /usuarios/:id`: Elimina un usuario.

### Pedidos (`/pedidos`)

*   `GET /pedidos`: Obtiene una lista de todos los pedidos.
*   `GET /pedidos/:id`: Obtiene un pedido específico por su ID.
*   `POST /pedidos`: Crea un nuevo pedido.
*   `PUT /pedidos/:id`: Actualiza un pedido existente.
*   `DELETE /pedidos/:id`: Elimina un pedido.

### Pedidos por Usuario

*   `GET /usuarios/:id/pedidos`: Obtiene todos los pedidos de un usuario específico.