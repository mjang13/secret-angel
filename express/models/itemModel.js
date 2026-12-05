import db from '../Database/db.js';

const getAllItems = (type) =>{
    if(type === undefined){
        return db.prepare(`
            SELECT ITEM. *, categories.name AS category_name
            FROM ITEM 
            JOIN categories ON ITEM.category_id = categories.id 
            ORDER BY ITEM.id 
            LIMIT 10 OFFSET 0;
            `).all();
    }else{
        return db.prepare(`
            SELECT ITEM. *, categories.name AS category_name
            FROM ITEM 
            JOIN categories ON ITEM.category_id = categories.id
            WHERE ITEM.type = ?
            ORDER BY ITEM.id
            LIMIT 10 OFFSET 0;
            `).all(type);
    }
};

const getItemById = (id) =>{
    return db.prepare(`
        SELECT * FROM ITEM WHERE id = ?;
        `).get(id);
};

const insertItem = (item) =>{
    return db.prepare(`
        INSERT INTO ITEM(
            title, description, type,
            user_id, category_id, location_id
        )
            VALUES(?,?,?,?,?,?);
        `).run(
            item.title,
            item.description,
            item.type,
            item.user_id,
            item.category_id,
            item.location_id
        );
};

const deleteItemById = (id) => {
    return db.prepare(`
        DELETE FROM ITEM WHERE id = ?;
        `).run(id);
};


export { getAllItems,getItemById,insertItem, deleteItemById};