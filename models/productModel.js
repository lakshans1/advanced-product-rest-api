import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name : {
        type : String,
        required : [true, "product name is required"],
        trim : true,
        minlength : [2,"product name must be least 2 characters "]
    },

    category : {
        type : String,
        required : [true,"category name is required"],
        trim : true
    },

    price : {
        type : Number,
        required : [true,"price is required"],
        trim : true,
        min : [0,"price canot be negetive"],
        validate : {
            validator : Number.isInteger,
            message : "Stock must be Whole number"
        }
    }
});

const Product = mongoose.model("Product",productSchema);

export default Product;