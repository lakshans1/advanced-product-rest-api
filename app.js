import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import productRoute from "./routes/productRoute.js";

dotenv.config();
const app = express();
app.use(express.json());
connectDB();
app.use("/api/products",productRoute);

const PORT = process.env.PORT || 5001;

app.listen(PORT,() =>{
    console.log(`server is runing PORT ${PORT}`);
});