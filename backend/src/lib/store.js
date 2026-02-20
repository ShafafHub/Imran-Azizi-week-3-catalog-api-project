import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { v4 as uuid } from "uuid";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, "../data/db.json");

const readDB = () => JSON.parse(fs.readFileSync(dbPath));
const writeDB = (data) => fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));

// PRODUCTS
export const listProducts = () => readDB().products;
export const findProductById = (id) =>
  readDB().products.find((p) => p.id === id);

export const createProduct = (data) => {
  const db = readDB();
  const newProduct = { id: uuid(), ...data };
  db.products.push(newProduct);
  writeDB(db);
  return newProduct;
};

export const updateProduct = (id, data) => {
  const db = readDB();
  const index = db.products.findIndex((p) => p.id === id);
  if (index === -1) return null;
  db.products[index] = { ...db.products[index], ...data };
  writeDB(db);
  return db.products[index];
};

export const deleteProduct = (id) => {
  const db = readDB();
  db.products = db.products.filter((p) => p.id !== id);
  writeDB(db);
};

// CATEGORIES
export const listCategories = () => readDB().categories;
export const findCategoryById = (id) =>
  readDB().categories.find((c) => c.id === id);

export const createCategory = (data) => {
  const db = readDB();
  const newCategory = { id: uuid(), ...data };
  db.categories.push(newCategory);
  writeDB(db);
  return newCategory;
};

export const updateCategory = (id, data) => {
  const db = readDB();
  const index = db.categories.findIndex((c) => c.id === id);
  if (index === -1) return null;
  db.categories[index] = { ...db.categories[index], ...data };
  writeDB(db);
  return db.categories[index];
};

export const deleteCategory = (id) => {
  const db = readDB();
  db.categories = db.categories.filter((c) => c.id !== id);
  writeDB(db);
};