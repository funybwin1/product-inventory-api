# Product Inventory API

Backend Development **Group 5** project. A small Express.js API that manages products in an inventory.
It supports full CRUD (create, read, update, delete) and keeps its data **in memory**, so there is no database. Data resets when the server restarts.

## Features

- Add, list, edit and remove products
- Get one product by id
- Filter the list by category, search by name, or show only in-stock items
- Low-stock report (`/products/low-stock`)
- Input validation with clear 400 error messages
- 404 for unknown products and routes, and a friendly message for invalid JSON
- Custom middleware that logs every request

## Project structure

```
product-inventory-api/
├── server.js                      App setup, middleware, 404 and error handler
├── routes/
│   └── productRoutes.js           Maps each URL to a controller function
├── controllers/                   One file per endpoint
│   ├── index.js                   Collects all controllers
│   ├── getProducts.js             GET /products
│   ├── getLowStock.js             GET /products/low-stock
│   ├── getProduct.js              GET /products/:id
│   ├── createProduct.js           POST /products
│   ├── replaceProduct.js          PUT /products/:id
│   ├── updateProduct.js           PATCH /products/:id
│   └── deleteProduct.js           DELETE /products/:id
├── middleware/
│   ├── logger.js                  Logs every request
│   └── validate.js                Validates the body and the :id
├── data/
│   └── store.js                   In-memory product list
└── postman/
    └── Product-Inventory-API.postman_collection.json
```

## Run it

```bash
npm install
npm start
```

The API runs on `http://localhost:3000` (set the `PORT` environment variable to change it).
For auto-restart while developing, use `npm run dev`.

## Endpoints

| Method | Route | What it does | Success |
| --- | --- | --- | --- |
| GET | `/` | Welcome message and list of endpoints | 200 |
| GET | `/products` | List products. Optional: `?category=Food`, `?search=milk`, `?inStock=true` | 200 |
| GET | `/products/low-stock` | Products at or below a threshold. Optional: `?threshold=5` | 200 |
| GET | `/products/:id` | Get one product | 200 |
| POST | `/products` | Add a product | 201 |
| PUT | `/products/:id` | Replace a product (all fields needed) | 200 |
| PATCH | `/products/:id` | Change only the fields you send | 200 |
| DELETE | `/products/:id` | Remove a product | 200 |

### A product looks like this

```json
{
  "id": 5,
  "name": "Phone Charger",
  "category": "Electronics",
  "price": 4500,
  "quantity": 12,
  "createdAt": "2026-12-14T22:24:19.355Z",
  "updatedAt": "2026-12-14T22:24:19.355Z"
}
```

Rules: `name` is a non-empty string, `price` is a number (0 or more), `quantity` is a whole number (0 or more), and `category` is optional (defaults to `General`). Prices are in naira.

### Status codes

| Code | Meaning |
| --- | --- |
| 200 | OK |
| 201 | Product created |
| 400 | Invalid data, invalid id or invalid JSON |
| 404 | Product or route not found |

## Try it with curl

```bash
# list
curl http://localhost:3000/products

# create
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Phone Charger","category":"Electronics","price":4500,"quantity":12}'

# change only the quantity
curl -X PATCH http://localhost:3000/products/1 \
  -H "Content-Type: application/json" \
  -d '{"quantity":30}'

# delete
curl -X DELETE http://localhost:3000/products/1
```

## Test with Postman

1. Start the API with `npm start`.
2. In Postman, click **Import** and choose `postman/Product-Inventory-API.postman_collection.json`.
3. Run the collection in order. The "Create a product" request saves the new id so the requests after it use it automatically.

Every request has a test, so the Collection Runner shows which endpoints pass.

## Team

| Member | GitHub | What they built |
| --- | --- | --- |
| Chikezie Saturday | @funybwin1 | Project setup: `package.json`, `.gitignore`, `server.js` |
| Akinyele Oluwafemi | _@username_ | `data/store.js` |
| Apeseh | _@username_ | `middleware/logger.js` and `LICENSE` |
| Brian | _@username_ | `middleware/validate.js` |
| Busari | _@username_ | `controllers/getProducts.js` |
| Erick | _@username_ | `controllers/getLowStock.js` |
| Landy Ernide Cadet | _@username_ | `controllers/getProduct.js` |
| Oluwafolafunmi Adenugba | _@username_ | `controllers/createProduct.js` |
| Omoniyi Benjamin Oluwaseyi | _@username_ | `controllers/replaceProduct.js` |
| Peace | _@username_ | `controllers/updateProduct.js` |
| Peninah | _@username_ | `controllers/deleteProduct.js` |
| Philipa | _@username_ | `routes/productRoutes.js` and `controllers/index.js` |
| Solomon | _@username_ | `README.md` and the Postman collection |

## Tech

Node.js, Express 5
