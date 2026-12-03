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


export const updateProduct = async(req,res) => {
    try{
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new : true,
                runValidators : true
            }
        );

        if(!product){
            return res.status(400).json({
                message : "Product Not found"
            });
        }

        res.status(200).json({
            message : "Update Successful",
            product
        });

    }catch(error){
        next(error);
    }
};

export const getProductById = async(req,res) =>{
    try{
        const product = await Product.findById(req.params.id)

        if(!product){
           return res.status(404).json({
                message : "Product Not found"
            })
        }

        res.status(200).json(product);

    }catch(error){
        next(error);
    }
};

export const deleteProduct = async(req,res) =>{
    try{    
        const product = await Product.findByIdAndDelete(req.params.id);

        if(!product){
            return res.status(404).json({
                message : "Product not found"
            })
        }

        res.status(200).json({
            message : "Product deleted Successfuly",
            product
        })
    }catch(error){
        next (error);
    }
}