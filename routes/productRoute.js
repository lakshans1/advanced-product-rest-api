import express from "express";
import { createProduct, deleteProduct, getProductById, updateProduct } from "../controllers/productController.js";

const router = express.Router();

router.post("/",createProduct);
router.put("/:id",updateProduct);
router.patch("/:id",updateProduct);
router.get("/:id",getProductById);
router.delete("/:id",deleteProduct);

export default router;