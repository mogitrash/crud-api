# CRUD API — Product Catalog

## Requirements

- **Node.js** `24.10.0` or higher
- npm

## Installation

1. Clone the repository and install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root (do **not** commit it). Copy from `.env.example` and adjust if needed:

   ```bash
   cp .env.example .env
   ```

   Required variable:

   | Variable | Description            |
   | -------- | ---------------------- |
   | `PORT`   | HTTP port to listen on |

## Running the application

- **Development** (auto-restart with nodemon + tsx):

  ```bash
  npm run start:dev
  ```

- **Production** (compile with `tsc`, then run `node dist/index.js`):

  ```bash
  npm run start:prod
  ```

The server listens on `http://localhost:<PORT>` (see your `.env`).

---

## API

Base path: **`/api`**

| Method   | Path                       | Description                                                          |
| -------- | -------------------------- | -------------------------------------------------------------------- |
| `GET`    | `/api/products`            | List all products (`200`, JSON array)                                |
| `GET`    | `/api/products/:productId` | Get one product by UUID (`200` / `400` invalid id / `404` not found) |
| `POST`   | `/api/products`            | Create a product (`201` / `400` validation error)                    |
| `PUT`    | `/api/products/:productId` | Replace a product (`200` / `400` / `404`)                            |
| `DELETE` | `/api/products/:productId` | Delete a product (`204` / `400` / `404`)                             |

### Product shape

| Field         | Type          | Notes                                                 |
| ------------- | ------------- | ----------------------------------------------------- |
| `id`          | string (UUID) | Set by the server on create                           |
| `name`        | string        | Required                                              |
| `description` | string        | Required                                              |
| `price`       | number        | Required, must be **> 0**                             |
| `category`    | string        | Required: `"electronics"`, `"books"`, or `"clothing"` |
| `inStock`     | boolean       | Required                                              |
