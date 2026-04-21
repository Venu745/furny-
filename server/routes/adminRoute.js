
import express from 'express'
import { adminLogin, adminlogout, isAdminAuth } from '../controllers/adminController.js';
import authAdmin from '../middleware/authAdmin.js';

const adminRouter = express.Router();

adminRouter.post('/login', adminLogin)
adminRouter.get('/is-auth',authAdmin, isAdminAuth);
adminRouter.get('/logout' , adminlogout)

export default adminRouter;