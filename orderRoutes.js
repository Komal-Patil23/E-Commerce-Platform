
import express from "express";
import {createOrder,stripePayment} from "../controllers/orderController.js";
import {protect} from "../middleware/auth.js";
const router=express.Router();
router.post("/",protect,createOrder);
router.post("/pay",stripePayment);
export default router;
