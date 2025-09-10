const categories = require("../data/categories");
const products = require("../data/products")

const getAllCategories = (req, res) => {
  res.status(200).send({ categories: categories });
};

function getCategoryById(req, res) {
  console.log(req.params.ID);
  const ID = req.params.ID;
  const index = categories.findIndex((c) => c.id == ID);

  if (index == -1) {
    res.status(400).send({ msg: "category not found", success: false });
  } else {
    const category = categories.find((c) => c.id == ID);
    res.status(200).send({ category: category, success: true });
  }
}

function createCategory(req, res) {
  console.log(req.body);
  newCat = {
    id: categories.length + 1,
    name: req.body.name,
  };
  categories.push(newCat);
  res.status(200).send({ msg: "category added successfully" });
}

function deleteCategory(req, res) {
  console.log(req.params.ID);
  const ID = parseInt(req.params.ID);

  // Find category index
  const index = categories.findIndex((c) => c.id == ID);
  if (index === -1) {
    return res.status(400).send({ msg: "Category not found", success: false });
  }

  // Check if any product belongs to this category
  const hasProducts = products.some((p) => p.categoryID == ID);
  if (hasProducts) {
    return res
      .status(400)
      .send({
        msg: "Category contains products, cannot delete",
        success: false,
      });
  }

  // Safe to delete
  categories.splice(index, 1);
  res.status(200).send({ msg: "Category deleted successfully", success: true });
}

function updateCategory(req, res) {
  console.log(req.params.ID);
  const ID = req.params.ID;
  const index = categories.findIndex((b) => b.id == ID);

  if (index == -1) {
    res.status(400).send({ msg: "category not found", success: false });
  } else {
    categories[index].name = req.body.name || categories[index].name;
    res.status(200).send({ msg: "category updated successfully" });
  }
}

module.exports = {
  getAllCategories,
  getCategoryById,
  createCategory,
  deleteCategory,
  updateCategory,
};
