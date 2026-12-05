import { getAllItems, getItemById,insertItem, deleteItemById } from '../models/itemModel.js';

const getItems = (req, res) => {
    const items = getAllItems(req.query.type);
    res.json(items);
};

const getOneItem = (req, res) => {
    const item = getItemById(req.params.id);

    if (item === undefined) {
        return res.status(404).json({
            error: 'Sorry Item does not exist'
        });
    }

    item.link = '/api/v1/items/' + item.id;
    item.listLink = '/api/v1/items'

    res.json(item);
};

const postItem = (req,res) =>{
    insertItem(req.body);

    res.status(201).json({
        message: 'Upload'
    });
};

const deleteItem = (req,res) =>{
    const item = getItemById(req.params.id);

    if(item === undefined){
        return res.status(404).json({
            error: 'Sorry Item does not exist'
        });
    }

    deleteItemById(req.params.id);

    res.json({
        message: "Item deleted"
    });
};

export { getItems, getOneItem, postItem,deleteItem};