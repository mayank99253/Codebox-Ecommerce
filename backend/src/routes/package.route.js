import express from 'express';
import { addProductInPackage, getPackage } from '../controllers/package.controller.js';
import {protectedRoute} from "../middlewares/auth.middleware.js"

export const packageRouter = express.Router();

packageRouter.use(protectedRoute)

packageRouter.post('/add-product/:productId', addProductInPackage)
packageRouter.get('/get-package', getPackage)