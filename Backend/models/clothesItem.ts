import mongoose from "mongoose";
import type {
    Fit,
    ClothingCategory,
    ClothingSize,
} from "../../Frontend/src/data/data.ts";

const ClothesItemSchema = new mongoose.Schema({
    name: {
        type:String,
        required: true,
    },
    fit: {
        type:String,
        enum:["men","women","kids"],
        required: true,
    },
    category: {
        type:String,
        enum:["t-shirt","hoodie", "shorts", "shirt", "pants"],
        required: true,
    },
    color: {
        type:String,
        required: true,
    },
    description: {
        type:String,
        required: true,
    },
    size: {
        type:String,
        enum:["XS","S","M","L","XL","XXL"],
        required: true,
    },
    price: {
        type:Number,
        required: true,
    },
    quantity: {
        type:Number,
        required: true,
    },

})

export default mongoose.model("ClothesItem",ClothesItemSchema,"clothesItem");