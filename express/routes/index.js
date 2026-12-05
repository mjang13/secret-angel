import express from 'express';
import itemRouter from './itemRouter.js';
import {getCategories, getLocations} from '../controllers/optionsController.js';

const router = express.Router();

router.use('/items',itemRouter);
router.get('/categories',getCategories);
router.get('/locations',getLocations);

export default router;