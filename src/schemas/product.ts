import z from 'zod';

export const productInputSchema = z.object({
  name: z.string(),
  description: z.string(),
  price: z.number().min(1),
  category: z.enum(['electronics', 'books', 'clothing']),
  inStock: z.boolean(),
});

export const productSchema = productInputSchema.extend({
  id: z.uuidv4(),
});

export type Product = z.infer<typeof productSchema>;
export type ProductInput = z.infer<typeof productInputSchema>;
