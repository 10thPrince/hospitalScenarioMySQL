import e from "express";
import { adminLogin } from "../controllers/userControllers.js";

const router = e.Router();

router.post('/admin', adminLogin);

export default router