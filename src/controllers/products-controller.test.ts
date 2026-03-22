import { app } from '../app.js';
import { test, expect, describe } from 'vitest';
import type { Product, ProductInput } from '../schemas/product.js';
import { randomUUID } from 'node:crypto';

const productInput: ProductInput = {
  name: 'Laptop',
  description: 'dev machine',
  price: 1299,
  category: 'electronics',
  inStock: true,
};

const updatedProductInput: ProductInput = {
  name: 'Gaming Laptop',
  description: 'updated machine',
  price: 1999,
  category: 'electronics',
  inStock: false,
};

describe('Scenario 1', () => {
  let product: Product | null = null;

  test('GET api/products should return empty array', async () => {
    const response = await app.inject({
      method: 'GET',
      url: 'api/products',
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual([]);
  });
  test('POST api/products should create object and return it', async () => {
    const response = await app.inject({
      method: 'POST',
      url: 'api/products',
      body: productInput,
    });

    product = response.json();

    expect(response.statusCode).toBe(201);
    expect(product).toMatchObject(productInput);
    expect(product?.id).toBeTypeOf('string');
  });
  test('GET api/products should return array with created product', async () => {
    const response = await app.inject({
      method: 'GET',
      url: 'api/products',
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toContainEqual(product);
  });
  test('DELETE api/products/:productId should delete record by id', async () => {
    const response = await app.inject({
      method: 'DELETE',
      url: `api/products/${product!.id}`,
    });

    expect(response.statusCode).toBe(204);
    expect(response.body).toBe('');
  });
});

describe('Scenario 2', () => {
  let product: Product | null = null;

  test('POST api/products should create object and return it', async () => {
    const response = await app.inject({
      method: 'POST',
      url: 'api/products',
      body: productInput,
    });

    product = response.json();

    expect(response.statusCode).toBe(201);
    expect(product).toMatchObject(productInput);
  });
  test('GET api/products/:productId should return product by id', async () => {
    const response = await app.inject({
      method: 'GET',
      url: `api/products/${product!.id}`,
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual(product);
  });
  test('GET api/products/:productId should return 400 for invalid id', async () => {
    const response = await app.inject({
      method: 'GET',
      url: 'api/products/not-a-uuid',
    });

    expect(response.statusCode).toBe(400);
    expect(response.json()).toMatchObject({
      message: 'Invalid product id.',
    });
  });
  test('DELETE api/products/:productId should delete record by id', async () => {
    const response = await app.inject({
      method: 'DELETE',
      url: `api/products/${product!.id}`,
    });

    expect(response.statusCode).toBe(204);
  });
});

describe('Scenario 3', () => {
  let product: Product | null = null;

  test('POST api/products should create object and return it', async () => {
    const response = await app.inject({
      method: 'POST',
      url: 'api/products',
      body: productInput,
    });

    product = response.json();

    expect(response.statusCode).toBe(201);
    expect(product).toMatchObject(productInput);
  });
  test('PUT api/products/:productId should update product and return it', async () => {
    const response = await app.inject({
      method: 'PUT',
      url: `api/products/${product!.id}`,
      body: updatedProductInput,
    });

    const updated = response.json();

    expect(response.statusCode).toBe(200);
    expect(updated).toMatchObject({ ...updatedProductInput, id: product!.id });
    product = updated;
  });
  test('GET api/products/:productId should return updated product', async () => {
    const response = await app.inject({
      method: 'GET',
      url: `api/products/${product!.id}`,
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual(product);
  });
  test('DELETE api/products/:productId should delete record by id', async () => {
    const response = await app.inject({
      method: 'DELETE',
      url: `api/products/${product!.id}`,
    });

    expect(response.statusCode).toBe(204);
  });
});

describe('Scenario 4', () => {
  test('POST api/products should return 400 for invalid body', async () => {
    const response = await app.inject({
      method: 'POST',
      url: 'api/products',
      body: {
        name: 'X',
        description: 'y',
        price: 0,
        category: 'electronics',
        inStock: true,
      },
    });

    expect(response.statusCode).toBe(400);
  });
  test('GET api/products/:productId should return 400 for invalid id', async () => {
    const response = await app.inject({
      method: 'GET',
      url: 'api/products/bad-id',
    });

    expect(response.statusCode).toBe(400);
    expect(response.json()).toMatchObject({
      message: 'Invalid product id.',
    });
  });
  test('DELETE api/products/:productId should return 404 for unknown id', async () => {
    const response = await app.inject({
      method: 'DELETE',
      url: `api/products/${randomUUID()}`,
    });

    expect(response.statusCode).toBe(404);
    expect(response.json()).toMatchObject({
      message: expect.stringContaining('not found'),
    });
  });
  test('PUT api/products/:productId should return 404 for unknown id', async () => {
    const response = await app.inject({
      method: 'PUT',
      url: `api/products/${randomUUID()}`,
      body: productInput,
    });

    expect(response.statusCode).toBe(404);
    expect(response.json()).toMatchObject({
      message: expect.stringContaining('not found'),
    });
  });
});
