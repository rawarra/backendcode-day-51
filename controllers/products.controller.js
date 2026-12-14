const productServices = require("../services/product.service");

const createProduct = async (req, res, next) => {
try{
    const product = await productServices.createProduct(req.body);
    
    res.status(201).json({message: "Product Added"});

}catch(err){
    next(err);
}
};

const getallProducts = async (req, res, next) => {
    try{
        const products = await productServices.getallProducts();
        res.status(200).json({data: products});

    }catch(err){
        next(err);
    }
};

const updateProduct = async (req, res, next) => {
    try{
        const product = await productServices.updateProduct(req.params.id, req.body);
        if(!product){
            return res.status(404).json({message: "Product not Found"});
        }
        res.status(200).json({message: "Products has updated"});

    }catch(err){
        next(err);
    }
};

const deleteProduct = async (req, res, next) => {
    try {
        const product = await productServices.deleteProduct(req.params.id);
        
        if(!product){
            return res.status(404).json({message: "product not found"});
        }
        res.status(200).json({message:"Products deleted"});

    }catch(err){
        next(err);
    }
};
module.exports = {createProduct, getallProducts, updateProduct, deleteProduct}