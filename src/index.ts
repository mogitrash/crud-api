import { configDotenv } from 'dotenv';
import fastify from 'fastify';
import { productsController } from './controllers/products-controller.ts';

configDotenv();

const app = fastify();

app.register(productsController, { prefix: 'api' });

app.listen({ port: Number(process.env.PORT) }, (err, address) => {
  if (err) {
    process.exit(1);
  }
});
