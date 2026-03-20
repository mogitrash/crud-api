import type { FastifyPluginCallback } from 'fastify';
import { productInputSchema, type ProductInput, type Product } from '../schemas/product.js';
import z from 'zod';
import { v4 } from 'uuid';
import { treeifyError } from 'zod/v4/core';

const products: Map<string, Product> = new Map();

export const productsController: FastifyPluginCallback = (fastify, opts, done) => {
  fastify.get('/products', (req, reply) => {
    return reply.code(200).send(Array.from(products.values()));
  });

  fastify.get<{ Params: { productId: string } }>('/products/:productId', (req, reply) => {
    const { productId } = req.params;

    const res = z.uuidv4().safeParse(productId);

    if (res.error) {
      return reply.code(400).send({
        message: `Invalid product id.`,
      });
    }

    const product = products.get(productId);

    if (!product) {
      return reply.code(404).send({
        message: `Product with id ${productId} not found.`,
      });
    }

    return reply.code(200).send(product);
  });

  fastify.post<{ Body: ProductInput }>('/products', (req, reply) => {
    const res = productInputSchema.safeParse(req.body);

    if (!res.success) {
      return reply.code(400).send(treeifyError(res.error));
    }

    const newProduct: Product = { ...res.data, id: v4() };

    products.set(newProduct.id, newProduct);

    reply.code(201).send(newProduct);
  });

  fastify.put<{ Body: ProductInput; Params: { productId: string } }>(
    '/products/:productId',
    (req, reply) => {
      const { productId } = req.params;

      const uuidRes = z.uuidv4().safeParse(productId);

      if (!uuidRes.success) {
        return reply.code(400).send({
          message: `Invalid product id.`,
        });
      }

      const product = products.get(productId);

      if (!product) {
        return reply.code(404).send({
          message: `Product with id ${productId} not found.`,
        });
      }

      const inputRes = productInputSchema.safeParse(req.body);

      if (!inputRes.success) {
        return reply.code(400).send(treeifyError(inputRes.error));
      }

      const newProduct: Product = { ...product, ...inputRes.data };

      products.set(productId, newProduct);

      reply.code(200).send(newProduct);
    },
  );

  fastify.delete<{ Params: { productId: string } }>('/products/:productId', (req, reply) => {
    const { productId } = req.params;

    const uuidRes = z.uuidv4().safeParse(productId);

    if (!uuidRes.success) {
      return reply.code(400).send({
        message: `Invalid product id.`,
      });
    }

    const hasProduct = products.has(productId);

    if (!hasProduct) {
      return reply.code(404).send({
        message: `Product with id ${productId} not found.`,
      });
    }

    products.delete(productId);

    return reply.code(204).send();
  });

  done();
};
