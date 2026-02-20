import express from "express";
import {
  listProducts,
  findProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../lib/store.js";
import { validateProduct } from "../lib/validate.js";

const router = express.Router();

// GET /products
router.get("/", (req, res) => {
  let products = listProducts();
  const { search, limit = 10, offset = 0 } = req.query;

  if (search)
    products = products.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );

  const result = products.slice(Number(offset), Number(offset) + Number(limit));
  res.json(result);
});

// GET /products/:id
router.get("/:id", (req, res) => {
  const product = findProductById(req.params.id);
  if (!product) return res.status(404).json({ error: "Not found" });
  res.json(product);
});

// POST /products
router.post("/", (req, res) => {
  const error = validateProduct(req.body);
  if (error) return res.status(400).json({ error });

  const product = createProduct(req.body);
  res.status(201).json(product);
});

// PUT /products/:id
router.put("/:id", (req, res) => {
  const product = updateProduct(req.params.id, req.body);
  if (!product) return res.status(404).json({ error: "Not found" });
  res.json(product);
});

// DELETE /products/:id
router.delete("/:id", (req, res) => {
  deleteProduct(req.params.id);
  res.status(204).send();
});

export default router;