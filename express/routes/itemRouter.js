import express from 'express';
import {getItems,getOneItem,postItem,deleteItem} from '../controllers/itemController.js';
import {validateItemId,validateItem,validateItemQuery} from '../middleware/validation.js';
const itemRouter = express.Router();

itemRouter.get('/',validateItemQuery, getItems);
itemRouter.get('/:id',validateItemId,getOneItem);
itemRouter.post('/',validateItem,postItem);
itemRouter.delete('/:id', validateItemId, deleteItem);
export default itemRouter;