import{getAllCategories, getAllLocations} from '../models/optionModel.js';

const getCategories = (req,res) => {
    const categories = getAllCategories();
    res.json(categories);
};

const getLocations = (req,res) => {
    const locations = getAllLocations();
    res.json(locations);
};

export {getCategories, getLocations};