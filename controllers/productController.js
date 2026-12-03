import Product from "../models/productModel.js";

export const createProduct = async(req,res,next) =>{
    try{

        const {name,category,price,stock} = req.body;

        if(
            typeof name !== "string" || 
            !name.trim() ||
            typeof category !== "string" ||
            !category.trim() ||
            price === undefined ||
            stock === undefined 
        ){
            return res.status(400).json({
                message : "All product fiels are required"
            });
        }

        if(
            typeof price !== "number" ||
            !Number.isFinite(price) ||
            price < 0 ||
            typeof stock !== "number" ||
            !Number.isFinite(stock) ||
            stock < 0
        ){
            return res.status(400).json({
                message : "Invalid price or stock value"
            });
        }

        const product = await Product.create({
            name : name.trim(),
            category : category.trim(),
            price : price,
            stock : stock
        });

        res.status(200).json({
            message : "Product Created Successfuly",
            product
        });

    }catch(error){
        next(error);
    }
};