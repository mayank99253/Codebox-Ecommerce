import express from 'express';
import { addProductInPackage, getPackage, removeProductFromPackage } from '../controllers/package.controller.js';
import {protectedRoute} from "../middlewares/auth.middleware.js"

export const packageRouter = express.Router();

packageRouter.use(protectedRoute)

packageRouter.post('/add-product/:productId', addProductInPackage)
packageRouter.post('/remove-product/:productId', removeProductFromPackage)
packageRouter.get('/get-package', getPackage)