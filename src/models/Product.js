import mongoose from "mongoose";

const ProductSchema = mongoose.Schema({
    name : {
        type: String,
        required : true,
        trim : true
    },
    description : {
        type : String,
        required : true,
        trim:true
    },
    quantity : {
        type: Number,
        required : true,
        min : 0
    },
    price : {
        type : Number,
        required : true,
        min : 0
    }
}, {timestamps : true})

const Product = mongoose.model("Product", ProductSchema)

export default Product;