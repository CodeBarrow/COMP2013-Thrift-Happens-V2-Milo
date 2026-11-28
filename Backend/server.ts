import express, {response, type Express} from "express";
import mongoose from "mongoose";
import cors from "cors";
import ClothesItem from "./models/clothesItem";
import "dotenv/config";

const server: Express = express();
const port: Number = 3000;
const {MONGO_URI} = process.env;

server.use(express.urlencoded({extended: true}));
server.use(express.json());
server.use(cors());


if(!MONGO_URI) {
    throw new Error("Mongo not found");
}
mongoose.connect(MONGO_URI)
.then(() => server.listen(port, () => {console.log("connected")}))
.catch((error) => console.log(error));

server.get("/",(request,response) => {
    response.send("Server is live");
});

server.get("/data", async (request,response) => {
    try {
        const data = await ClothesItem.find()
        response.status(200).send(data);
    } catch (error){
        response.status(500).send(error);
    }
});

server.post("/data", async(request,response) => {
    const {id, name, image, fit, category, size, color, description, price, quantity, itemQuantity} = request.body;
    const newArticle = new ClothesItem({id, name, image, fit, category, size, color, description, price, quantity, itemQuantity});
    try{
        await newArticle.save();
        response.status(201).send({message: `The new item with id ${id} has been added successfully.`})
    }catch (error) 
    {
        console.log(error);
        response.status(500).send(error);
    }
});

server.delete("/data/:id", async (request, response) => {
    const id = Number(request.params.id);
    try {
        await ClothesItem.findOneAndDelete({id})
        response.status(200).send({message: `The item with id ${id} has been deleted successfully.`});
    } catch (error) {
        console.log(error);
        response.status(500).send(error);
    }
});

server.patch("/data/:id", async (request,response) => {
    const id = Number(request.params.id);
    const clothesArticle = request.body;
    try {
        await ClothesItem.findOneAndUpdate({id}, {...clothesArticle});
        response.status(200).send({message: `Item with id ${id} has been successfully edited.`});
    } catch (error){
        console.log(error);
        response.status(500).send(error);
    }
})