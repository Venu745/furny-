
import express from 'express';

import authUser from '../middleware/authUser.js';
import { getAllOrder, getUserOrder, placeOrderCOD, placeOrderStripe } from '../controllers/orderController.js';
import authAdmin from '../middleware/authAdmin.js';


const orderRouter = express.Router();

orderRouter.post('/cod', authUser, placeOrderCOD)
orderRouter.get('/user', authUser, getUserOrder)
orderRouter.get('/admin', authAdmin, getAllOrder)
orderRouter.post('/stripe', authUser, placeOrderStripe)
export default orderRouter;