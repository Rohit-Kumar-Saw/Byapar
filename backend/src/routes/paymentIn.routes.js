import express from "express";
import { createPaymentIn } from "../controllers/paymentIn.controller.js";
import { isAuth } from "../middleware/auth.middleware.js";

const router = express.Router();
router.post("/", isAuth, createPaymentIn);

export default router;
