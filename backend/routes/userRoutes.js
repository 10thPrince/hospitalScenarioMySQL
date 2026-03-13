import e from "express";
import { adminLogin, adminLogout } from "../controllers/userControllers.js";
import { adminProtect } from "../middlewares/adminMiddleware.js";

const router = e.Router();

router.post('/admin/login', adminLogin);
router.get('/admin/logout', adminProtect, adminLogout);


export default router