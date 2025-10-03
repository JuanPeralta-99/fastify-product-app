require('dotenv').config();
const Fastify = require('fastify');
const db = require('./db');

const fastify = Fastify({ logger: true });

// Habilitar CORS
fastify.register(require('@fastify/cors'), { origin: "*" });

// Crear producto
fastify.post('/productos', async (request, reply) => {
  const { nombre, precio } = request.body;

  if (!nombre || precio == null) {
    return reply.status(400).send({ error: '⚠️ El nombre y precio son obligatorios' });
  }

  try {
    const res = await db.query(
      'INSERT INTO productos(nombre, precio) VALUES($1, $2) RETURNING id, nombre, precio',
      [nombre, precio]
    );
    return res.rows[0];
  } catch (err) {
    fastify.log.error(err);
    return reply.status(500).send({ error: '❌ Error al guardar el producto' });
  }
});

// Listar productos
fastify.get('/productos', async () => {
  const res = await db.query('SELECT id, nombre, precio FROM productos ORDER BY id');
  return res.rows;
});

// Eliminar producto
fastify.delete('/productos/:id', async (request, reply) => {
  const { id } = request.params;
  const res = await db.query('DELETE FROM productos WHERE id = $1 RETURNING id', [id]);
  if (res.rowCount === 0) {
    return reply.status(404).send({ error: '❌ Producto no encontrado' });
  }
  return { mensaje: 'Producto eliminado correctamente' };
});

// Iniciar servidor
const start = async () => {
  try {
    await fastify.listen({ port: process.env.PORT || 3001, host: '0.0.0.0' });
    fastify.log.info('✅ Servidor en ejecución');
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};
start();
