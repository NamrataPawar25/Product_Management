const brands = require("../data/brands");
const products= require("../data/products")

function getAllBrand(req, res) {
  res.status(200).send({ brands: brands });
}

function getBrandById(req, res) {
  console.log(req.body);
  const ID = req.params.ID;
  const index = brands.findIndex((b) => b.id == ID);
  if (index == -1) {
    res.status(400).send({ msg: "Brand not found", success: false });
  } else {
    const brand = brands.find((b) => b.id == ID);
    res.status(400).send({ brand: brand, success: false });
  }
}

function createBrand(req, res) {
  newBrand = {
    id: brands.length + 1,
    name: req.body.name,
  };
  brands.push(newBrand);
  res.status(200).send({ msg: "Brand added successfully", success: true });
}

function deleteBrand(req, res) {
  const ID = req.params.ID;

  const index = brands.findIndex((b) => b.id == ID);
  if (index === -1) {
    return res.status(400).send({ msg: "Category not found", success: false });
  }

  const hasProducts = products.some((p) => p.brandID == ID);
  if (hasProducts) {
    return res.status(400).send({
      msg: "Brand contains products, cannot delete",
      success: false,
    });
  }
  brands.splice(index, 1);
  res.status(200).send({ msg: "Brand deleted successfully", success: true });
}
function updateBrand(req, res) {
  console.log(req.params.ID);
  const ID = req.params.ID;
  const index = brands.findIndex((b) => b.id == ID);

  if (index == -1) {
    res.status(400).send({ msg: "Brand not found", success: false });
  } else {
    brands[index].name = req.body.name || brands[index].name;
    res.status(200).send({ msg: "Brand updated successfully" });
  }
}
module.exports = {
  getAllBrand,
  getBrandById,
  createBrand,
  deleteBrand,
  updateBrand,
};
