export const validateProduct = (p) => {
  if (!p.name || typeof p.name !== "string") return "Name required";
  if (p.price == null || typeof p.price !== "number" || p.price < 0)
    return "Price must be >= 0";
  if (!p.categoryId) return "Category ID required";
  return null;
};

export const validateCategory = (c) => {
  if (!c.name || typeof c.name !== "string") return "Name required";
  return null;
};