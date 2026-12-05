import { useState, useEffect } from "react";

const itemForm = (props) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("lost");

  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState("");
  const [categoryError, setCategoryError] = useState("");

  const [locations, setLocations] = useState([]);
  const [locationId, setLocationId] = useState("");
  const [locationError, setLocationError] = useState("");

  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/v1/categories")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Could not load categories");
        }

        return response.json();
      })
      .then((data) => setCategories(data))
      .catch((error) => setCategoryError(error.message));
  }, []);

  useEffect(() => {
    fetch("/api/v1/locations")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Could not load locations");
        }
        return response.json();
      })
      .then((data) => setLocations(data))
      .catch((error) => setLocationError(error.message));
  }, []);

  const handlerSubmit = (event) => {
    event.preventDefault();
    setMessage("");
    setSaving(true);

    const data = new URLSearchParams();

    data.append("title", title);
    data.append("description", description);
    data.append("type", type);
    data.append("user_id", "1");
    data.append("category_id", categoryId);
    data.append("location_id", locationId);

    fetch("/api/v1/items", {
      method: "POST",
      body: data,
    })
      .then((response) => {
        return response.json().then((data) => {
          if (!response.ok) {
            throw new Error(data.error);
          }

          return data;
        });
      })
      .then(() => {
        setMessage("Item registered successfully");
        setSaving(false);
        props.onItemAdded();
      })
      .catch((error) => {
        setMessage(error.message);
        setSaving(false);
      });
  };

  return (
    <form onSubmit={handlerSubmit}>
      <h2>Register Lost or Found Item</h2>

      <label>
        Title:
        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
      </label>

      <label>
        Category:
        <select
          value={categoryId}
          onChange={(event) => setCategoryId(event.target.value)}
        >
          <option value="">Choose a category</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </label>

      <p>{categoryError}</p>

      <label>
        Type:
        <select value={type} onChange={(event) => setType(event.target.value)}>
          <option value="lost">Lost</option>
          <option value="found">Found</option>
        </select>
      </label>

      <label>
        Location:
        <select
          value={locationId}
          onChange={(event) => setLocationId(event.target.value)}
        >
          <option value="">Choose a location</option>
          {locations.map((location) => (
            <option key={location.id} value={location.id}>
              {location.address}
            </option>
          ))}
        </select>
      </label>

      <p>{locationError}</p>

      <label>
        Details:
        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
      </label>

      <button type="submit" disabled={saving}>
        {saving ? "Saving..." : "Register"}
      </button>

      <p>{message}</p>
    </form>
  );
};

export default itemForm;
