
import express from "express";
import {
  listCategories,
  findCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../lib/store.js";
import { validateCategory } from "../lib/validate.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.json(listCategories());
});

router.get("/:id", (req, res) => {
  const cat = findCategoryById(req.params.id);
  if (!cat) return res.status(404).json({ error: "Not found" });
  res.json(cat);
});

router.post("/", (req, res) => {
  const error = validateCategory(req.body);
  if (error) return res.status(400).json({ error });

  const cat = createCategory(req.body);
  res.status(201).json(cat);
});

router.put("/:id", (req, res) => {
  const cat = updateCategory(req.params.id, req.body);
  if (!cat) return res.status(404).json({ error: "Not found" });
  res.json(cat);
});

router.delete("/:id", (req, res) => {
  deleteCategory(req.params.id);
  res.status(204).send();
});

export default router;