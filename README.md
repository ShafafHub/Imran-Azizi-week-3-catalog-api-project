# Week 3: Catalog API v1 (Express)

Goal: learn Express and REST by building a catalog API with products and categories.

This week is beginner-friendly and self-contained. Follow the handbook in the starter.

## What you will build
A REST API called `catalog-api` that can:
- List products and categories
- Get a product or category by id
- Create, update, and delete products and categories

## Learning outcomes
- Build an Express server
- Use middleware and routing
- Validate JSON request bodies
- Use params and query strings
- Write tests for an Express API

## Day-by-day plan (Sat-Thu)
Day 1 - Express basics
- Read the handbook (docs folder)
- Start the server and call `/health`
- Understand routes and middleware

Day 2 - Products routes
- Implement `GET /products`
- Implement `GET /products/:id`
- Add search and pagination

Day 3 - Categories routes
- Implement `GET /categories`
- Implement `GET /categories/:id`

Day 4 - Write routes
- Implement `POST`, `PUT`, `DELETE` for products and categories
- Validate input and return good errors

Day 5 - Tests + demo
- Write tests for the main routes
- Demo with curl

## Starter pack (Milestone #3 template)
Copy the starter pack into a new repo:
```bash
cp -R week03-catalog-api-v1/starter ~/projects/catalog-api
cd ~/projects/catalog-api
npmi
npmstart
```

## Handbook (read this first)
Start at `starter/docs/README.md`. It explains Express, middleware, routing, and testing.

## Mini labs (do before the milestone)
Complete the labs in `starter/labs/README.md`.

## Tutorial path (follow in order)
### Lesson 1: Run the server
```bash
npm start
curl http://localhost:3000/health
```

### Lesson 2: Products list and get
1) Open `src/lib/store.js`
2) Implement `listProducts` and `findProductById`
3) Test: `curl http://localhost:3000/products`

### Lesson 3: Create product
1) Open `src/lib/validate.js`
2) Validate product input
3) Implement `POST /products`

### Lesson 4: Categories
1) Implement category routes and store functions
2) Test with curl

### Lesson 5: Tests
1) Open `tests/catalog.test.js`
2) Add tests for key routes
3) Run: `npmtest`

## Milestone #3 requirements
### Required endpoints
- `GET /health` -> `{ "status": "ok" }`
- `GET /products`
- `GET /products/:id`
- `POST /products`
- `PUT /products/:id`
- `DELETE /products/:id`
- `GET /categories`
- `GET /categories/:id`
- `POST /categories`
- `PUT /categories/:id`
- `DELETE /categories/:id`

### Required behaviors
- JSON responses with correct status codes
- Validate required fields:
  - Product: `name` (string), `price` (number >= 0), `categoryId` (string)
  - Category: `name` (string)
- Search by name with `?search=`
- Pagination with `?limit=` and `?offset=`
- At least 8 passing tests
- README with example curl commands

### Suggested stretch ideas (optional)
- Return products for a category: `GET /categories/:id/products`
- Add `sku` field and validate uniqueness
- Add basic logging middleware

## Submission
Open an issue using the Milestone template and submit a PR.

## Demo checklist
- Show `/health`
- List products and categories
- Create and update a product
- Delete a category
- Show tests passing

## Troubleshooting
- If `pnpm` is missing, install it from `TOOLING.md`
- If port 3000 is busy, change it in `src/index.js`
