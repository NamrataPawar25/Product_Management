const brands = require("../data/brands");
const categories = require("../data/categories");
const products = require("../data/products");

const getAllProducts = (req, res) => {
  res.status(200).send({ products: products });
};

function getProductById(req, res) {
  console.log(req.params.ID);
  const ID = req.params.ID;
  const index = products.findIndex((p) => p.id == ID);

  if (index == -1) {
    res.status(400).send({ msg: "product not found", success: false });
  } else {
    const product = products.find((p) => p.id == ID);
    res.status(200).send({ product: product, success: true });
  }
}

function createProduct(req, res) {
  console.log(req.body);
  const cat = categories.find((c) => c.id == req.body.categoryID);
  const br = brands.find((b) => b.id == req.body.brandID);
  if (!cat) {
    return res.status(400).send({ msg: "category not found" });
  } else if (!br) {
    return res.status(400).send({ msg: "Brand not found", success: false });
  } else {
    const newproducts = {
      id: Date.now(),
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      stock: req.body.quantity,
      categoryID: cat.id,
      brandID: br.id,
    };
    products.push(newproducts);
    res.status(200).send({ msg: "product created successfully" });
  }
}

function deleteProduct(req, res) {
  console.log(req.params.ID);
  const ID = req.params.ID;
  const index = products.findIndex((p) => p.id == ID);

  if (index == -1) {
    res.status(400).send({ msg: "product not found", success: false });
  } else {
    products.splice(index, 1);
    res.status(200).send({ msg: "product deleted successfully" });
  }
}

function updateProduct(req, res) {
  console.log(req.params.ID);
  const ID = req.params.ID;
  const index = products.findIndex((p) => p.id == ID);

  if (index == -1) {
    res.status(400).send({ msg: "product not found", success: false });
  } else {
    products[index].price = req.body.price || products[index].price;
    res.status(200).send({ msg: "product updated successfully" });
  }
}

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProduct,
  updateProduct,
};
