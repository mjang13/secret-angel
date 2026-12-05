const validateItemId = (req,res,next) => {
    const id = Number(req.params.id);

    if(!Number.isSafeInteger(id) || id <= 0){
        return res.status(400).json({
            error: 'Item ID must be a positive integer'
        });
    }

    next();
};

const validateItem = (req,res,next) =>{
    const item = req.body;

    if(!item||typeof item !== 'object' || Array.isArray(item)){
        return res.status(400).json({
            error: 'A object is required'
        });
    }

    item.user_id = Number(item.user_id);
    item.category_id = Number(item.category_id);
    item.location_id = Number(item.location_id);

    if(typeof item.title !== 'string' || item.title.trim() === ''){
        return res.status(400).json({
            error: 'Title is required'
        });
    }

    if(typeof item.description !== 'string' || item.description.trim() === ''){
        return res.status(400).json({
            error:'Description is required'
        });
    }

    if(item.type !== 'lost' && item.type !== 'found'){
        return res.status(400).json({
            error:'Type must be lost or found'
        });
    }

    if(typeof item.user_id !== 'number' || item.user_id <= 0 || item.user_id % 1 !== 0){
        return res.status(400).json({
            error:'Invalid user ID'
        });
    }

    if(typeof item.category_id !== 'number' || item.category_id <= 0 || item.category_id % 1 !== 0){
        return res.status(400).json({
            error:'Invalid category ID'
        });
    }

    if(typeof item.location_id !== 'number' || item.location_id <= 0 || item.location_id % 1 !== 0){
        return res.status(400).json({
            error: 'Invalid location ID'
        });
    }

    next();
}

const validateItemQuery = (req,res,next) =>{
    const type = req.query.type;

    if(type !== undefined && type !== 'lost' && type !== 'found'){
        return res.status(400).json({
            error: 'Type must be lost or found'
        });  
    }

    next();
}

export{validateItemId,validateItem, validateItemQuery};