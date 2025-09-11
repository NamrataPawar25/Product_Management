const express = require("express");
require("dotenv").config();
const productRouter = require("./routes/productRoute");
const categoryRouter = require("./routes/categoryRouter");
const brandRouter= require("./routes/brandRouter")

const app = express();

const port = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => res.send("Hello World"));

app.use("/api/product", productRouter);
app.use("/api/category", categoryRouter);
app.use("/api/brand", brandRouter);

app.listen(port, () => console.log(`Example app listening on port ${port}!`));

// http://localhost:7000/api/category/getAllcategories
// http://localhost:7000/api/category/createCategory
// http://localhost:7000/api/category/getCategoryById
// http://localhost:7000/api/category/deleteCategory
// http://localhost:7000/api/category/updateCategory

// http://localhost:7000/api/product/getAllproducts
// http://localhost:7000/api/product/createProduct
// http://localhost:7000/api/product/getProductById
// http://localhost:7000/api/product/deleteProduct
// http://localhost:7000/api/product/updateProduct
// http://localhost:7000/api/product/createBrand

// http://localhost:7000/api/brand/getAllBrand
// http://localhost:7000/api/brand/createBrand
// http://localhost:7000/api/brand/getBrandById
// http://localhost:7000/api/brand/deleteBrand
// http://localhost:7000/api/brand/updateBrand

