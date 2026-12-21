// const express = require('express');
// const router = express.Router();

// router.get("/", (req,res) => {
//     res.send("All Products");
// });

// router.get("/:id", (req,res) => {
//     res.send(`Product Id: ${req.params.id}`);
// });

// module.exports = router;


// =========================================
// ============ E-COMMERCE SITE ============
// =========================================

const express = require('express')
const router = express.Router();

const { products, cart } = require("../data/store");

// GET all the Products 
router.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Here are your Products",
        products: products
    });
});

// GET a specific Product
router.get("/:id", (req, res) => {
    const productId = Number(req.params.id);

    const product = products.find((product) => {
        return product.id === productId;
    });

    if (!product) {
        return res.status(404).json({
            success: false,
            message: "The product, you are looking for, is not available"
        });
    }

    res.status(200).json({
        success: true,
        message: "Here is your Requested Product",
        product: product
    });
});

// ADD Product 
router.post("/", (req, res) => {

    // Object Destructuring
    const { name, price } = req.body;

    const newId = products.length === 0 ? 1 : Math.max(...products.map((product) => product.id)) + 1;
    // Math.max((...resultArray)) + 1
    // Math.max([1,2,3]) + 1
    // 3 + 1 = 4
    // newId = 4

    const newProduct = {
        id: newId,
        name: name,
        price: price
    };

    products.push(newProduct);

    res.status(201).json({
        success: true,
        message: "New Product Added",
        product: newProduct
    });

});

// DELETE PRODUCT
router.delete("/:id", (req, res) => {
    const productId = Number(req.params.id);

    const productIndex = products.findIndex((product) => {
        return productId === product.id;
    });

    if (productIndex === -1) {
        return res.status(404).json({
            success: false,
            essage: "Product not found"
        });
    }

    const deletedProduct = products.splice(productIndex, 1)[0];

    res.status(200).json({
        success: true,
        message: "Deleted Successfully",
        product: deletedProduct
    });

})

module.exports = router;
