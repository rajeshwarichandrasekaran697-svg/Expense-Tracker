import express from "express";
import { getAllUsers, getAllExpenses } from "../controllers/adminController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

router.use(authMiddleware, adminMiddleware);
router.get("/users", getAllUsers);
router.get("/expenses", getAllExpenses);

export default router;
