import {Router} from "express";
import { getProducts,getSingleProduct,createProduct,updatProduct,deleteProduct } from "../controllers/productsControllers";
const router=Router();


router.get("/products/",getProducts);
router.get("/products/:id/",getSingleProduct);
router.post("/products/",createProduct);
router.put("/products/:id/",updatProduct);
router.delete("/products/:id",deleteProduct);

export default router;