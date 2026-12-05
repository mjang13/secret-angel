import {useState} from 'react';

const ItemList = (props) => {
    const [message,setMessage] = useState('');
    const [deleting, setDeleting] = useState(false);

    const handleDelete = (id) => {
        setMessage('');
        setDeleting(true);

        fetch('/api/v1/items/' + id,{
            method: 'DELETE'
        })

        .then(response => {
            return response.json().then(data=>{
                if(!response.ok){
                    throw new Error(data.error);
                }
                return data;
            });
        })
        .then(()=>{
            setMessage('Item delete successfully');
            setDeleting(false);
            props.onItemDeleted();
        })
        .catch(error=>{
            setMessage(error.message);
            setDeleting(false);
        });
    };


    return(
        <>
            <p>{message}</p>
            <p>{deleting ? 'Deleting...' : ''}</p>

            {props.items.map(item => (
                <div key={item.id}>
                    <h2>{item.title}</h2>
                    <p>{item.description}</p>
                    <p>Type: {item.type}</p>
                    <p>Category: {item.category_name}</p>

                <button type='button' disabled={deleting} onClick={()=>handleDelete(item.id)}>
                    Delete
                </button>
                </div>
            ))}
        </>
    );
};

export default ItemList;