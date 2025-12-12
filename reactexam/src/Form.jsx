// src/FormBasic.js
import React, { useState, useEffect } from "react";
import axios from "axios";

const token = "qFZxWyiZrzqmV2J5";

const Formm = () => {
  const [form, setForm] = useState({
    Name: "",
    Description: "",
    Category: "",
    Amount: "",
    Stock: "",
    Image: null,
  });

  const [list, setList] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    axios
      .get("https://generateapi.techsnack.online/api/Examm", {
        headers: { Authorization: token },
      })
      .then((res) => {
        setList(res.data.Data);
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "Image") {
      setForm({ ...form, Image: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    for (let key in form) {
      formData.append(key, form[key]);
    }

    const config = {
      headers: {
        Authorization: token,
        "Content-Type": "multipart/form-data",
      },
    };

    const url = editId
      ? `https://generateapi.techsnack.online/api/Examm/${editId}`
      : "https://generateapi.techsnack.online/api/Examm";

    const axiosMethod = editId ? axios.patch : axios.post;

    axiosMethod(url, formData, config)
      .then(() => {
        fetchData();
        setForm({
          Name: "",
          Description: "",
          Category: "",
          Amount: "",
          Stock: "",
          Image: null,
        });
        setEditId(null);
      })
      .catch((err) => console.error(err));
  };

  const handleEdit = (item) => {
    setForm({
      Name: item.Name,
      Description: item.Description,
      Category: item.Category,
      Amount: item.Amount,
      Stock: item.Stock,
      Image: null,
    });
    setEditId(item._id);
  };

  const handleDelete = (id) => {
    axios
      .delete(`https://generateapi.techsnack.online/api/Examm/${id}`, {
        headers: { Authorization: token },
      })
      .then(() => fetchData())
      .catch((err) => console.error(err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>{editId ? "Edit Product" : "Add Product"}</h2>

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <input
          type="text"
          name="Name"
          placeholder="Name"
          value={form.Name}
          onChange={handleChange}
          required
        />
        <br />
        <br />

        <textarea
          name="Description"
          placeholder="Description"
          value={form.Description}
          onChange={handleChange}
          required
        />
        <br />
        <br />

        <input
          type="text"
          name="Category"
          placeholder="Category"
          value={form.Category}
          onChange={handleChange}
          required
        />
        <br />
        <br />

        <input
          type="number"
          name="Amount"
          placeholder="Amount"
          value={form.Amount}
          onChange={handleChange}
          required
        />
        <br />
        <br />

        <input
          type="number"
          name="Stock"
          placeholder="Stock"
          value={form.Stock}
          onChange={handleChange}
          required
        />
        <br />
        <br />

        <input
          type="file"
          name="Image"
          accept="image/*"
          onChange={handleChange}
          required={!editId}
        />
        <br />
        <br />

        <button type="submit">{editId ? "Update" : "Submit"}</button>
      </form>

      <h2 style={{ marginTop: "40px" }}>Product List</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {list.map((item) => (
          <div
            key={item._id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              width: "250px",
              borderRadius: "8px",
            }}
          >
            <h3>{item.Name}</h3>
            <p>{item.Description}</p>
            <img
              src={item.Image}
              alt={item.Name}
              style={{ width: "100%", height: "150px", objectFit: "cover" }}
            />
            <p>Category: {item.Category}</p>
            <p>Amount: ₹{item.Amount}</p>
            <p>Stock: {item.Stock}</p>

            <button onClick={() => handleEdit(item)}>Edit</button>
            <button
              onClick={() => handleDelete(item._id)}
              style={{ marginLeft: "10px" }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Formm;
