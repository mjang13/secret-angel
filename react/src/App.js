import { useState, useEffect } from "react";
import ItemList from './itemList.js';
import ItemForm from './itemForm.js';

const App = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [type, setType] = useState("");
  const [refresh, setRefresh] = useState(0);

  const handleItemAdded = () =>{
    setRefresh(refresh + 1);
  };

  useEffect(() => {
    setLoading(true);
    setError("");

    let url = "/api/v1/items";

    if (type !== "") {
      url = url + "?type=" + type;
    }

    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Could not load items");
        }

        return response.json();
      })

      .then((data) => {
        setItems(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, [type,refresh]);

  return (
    <>
      <h1>Secret Angel</h1>

      <p>Lost and Found</p>

      <select value={type} onChange={(event) => setType(event.target.value)}>
        <option value=""> Items </option>
        <option value="lost"> Lost Items </option>
        <option value="found">Found Items</option>
      </select>

      <p>{loading ? "Loading..." : ""}</p>
      <p>{error}</p>

    <ItemList items={items} onItemDeleted={handleItemAdded}/>
    <ItemForm onItemAdded={handleItemAdded}/>
    </>
  );
};

export default App;
