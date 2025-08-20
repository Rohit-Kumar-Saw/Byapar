import express from "express"
import { isAuth } from "../middleware/auth.middleware.js";
import { createBankAccount, deleteBankAccount, getBankAccountDetails, updateBankAccountDetails } from "../controllers/bankAccount.controller.js"

const router = express.Router();
router.route("/createBankAccount").post(createBankAccount);
router.route("/:id").delete(deleteBankAccount);
router.route("/:id").patch(updateBankAccountDetails);
router.route("/:id").get(getBankAccountDetails);


export default router;