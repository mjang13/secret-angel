import db from '../Database/db.js';

const getAllCategories = () => {
    return db.prepare(`
        SELECT * FROM categories;
        `).all();
};

const getAllLocations = () => {
    return db.prepare(`
        SELECT * FROM LOCATION;
        `).all();
};

export {getAllCategories, getAllLocations};