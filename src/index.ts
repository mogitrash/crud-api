import { configDotenv } from 'dotenv';
import fastify from 'fastify';
import { productsController } from './controllers/products-controller.js';

configDotenv();

const app = fastify();

app.setNotFoundHandler((req, reply) => {
  return reply.code(404).send('Endpoint not found.');
});

app.setErrorHandler((error, req, reply) => {
  reply.code(500).send('Internal server error.');
});

app.register(productsController, { prefix: 'api' });

app.listen({ port: Number(process.env.PORT) }, (err, address) => {
  if (err) {
    process.exit(1);
  }
});
