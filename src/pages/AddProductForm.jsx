import React, { useState } from "react";
import api from "../api/axiosInstance";

const AddProductForm = ({ close, onAdded }) => {
  const [form, setForm] = useState({
    name: "", brand: "", price: "", discount: "",
    description: "", category: "", quantity: "", expiryDate: "",location:"",phoneNumber:""
  });
  const [files, setFiles] = useState([]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleFiles = e => setFiles(e.target.files);


// inside AddProductForm.jsx
const handleSubmit = async e => {
  e.preventDefault();

  const payload = new FormData();
  // IMPORTANT: send product as a Blob so the multipart part has Content-Type: application/json
  payload.append("product", new Blob([JSON.stringify(form)], { type: "application/json" }));

  // append images if any
  if (files && files.length) {
    for (let i = 0; i < files.length; i++) {
      payload.append("images", files[i]);
    }
  }

  try {
    // Do NOT set Content-Type header manually
    const res = await api.post("/products/add", payload, { withCredentials: true });
    onAdded(res.data);
  } catch (err) {
    console.error("Add product error:", err);
    alert(err?.response?.data?.message || err.message || "Failed to add product.");
  }
};


  return (
    <div className="card p-3 mb-3">
      <h5>Add Product</h5>
     <form onSubmit={handleSubmit} className="container mt-4">
  <div className="row g-3">
    {/* File Input */}
    <div className="col-12">
      <label className="form-label">Upload Images</label>
      <input 
        type="file" 
        multiple 
        onChange={handleFiles} 
        className="form-control" 
        required 
      />
    </div>

    {/* Product Name */}
    <div className="col-md-6">
      <label className="form-label">Product Name</label>
      <input 
        type="text" 
        name="name" 
        placeholder="Enter Product Name" 
        value={form.name} 
        onChange={handleChange} 
        className="form-control" 
        required 
      />
    </div>

    {/* Brand */}
    <div className="col-md-6">
      <label className="form-label">Brand</label>
      <input 
        type="text" 
        name="brand" 
        placeholder="Brand" 
        value={form.brand} 
        onChange={handleChange} 
        className="form-control" 
      />
    </div>

    {/* Price */}
    <div className="col-md-4">
      <label className="form-label">Price</label>
      <input 
        type="number" 
        name="price" 
        placeholder="Price" 
        value={form.price} 
        onChange={handleChange} 
        className="form-control" 
        required 
      />
    </div>

    {/* Discount */}
    <div className="col-md-4">
      <label className="form-label">Discount</label>
      <input 
        type="text" 
        name="discount" 
        placeholder="Discount %" 
        value={form.discount} 
        onChange={handleChange} 
        className="form-control" 
      />
    </div>

    {/* Quantity */}
    <div className="col-md-4">
      <label className="form-label">Quantity</label>
      <input 
        type="number" 
        name="quantity" 
        placeholder="Quantity" 
        value={form.quantity} 
        onChange={handleChange} 
        className="form-control" 
        required 
      />
    </div>

    {/* Location */}
    <div className="col-md-6">
      <label className="form-label">Location</label>
      <input 
        type="text" 
        name="location" 
        placeholder="Location" 
        value={form.location} 
        onChange={handleChange} 
        className="form-control" 
      />
    </div>

    {/* Phone Number */}
    <div className="col-md-6">
      <label className="form-label">Phone Number</label>
      <input 
        type="text" 
        name="phoneNumber" 
        placeholder="Phone Number" 
        value={form.phoneNumber} 
        onChange={handleChange} 
        className="form-control" 
      />
    </div>

    {/* Category */}
    <div className="col-md-6">
      <label className="form-label">Category</label>
      <input 
        type="text" 
        name="category" 
        placeholder="Category" 
        value={form.category} 
        onChange={handleChange} 
        className="form-control" 
        required 
      />
    </div>

    {/* Expiry Date */}
    <div className="col-md-6">
      <label className="form-label">Expiry Date</label>
      <input 
        type="date" 
        name="expiryDate" 
        value={form.expiryDate} 
        onChange={handleChange} 
        className="form-control" 
      />
    </div>

    {/* Description */}
    <div className="col-12">
      <label className="form-label">Description</label>
      <textarea 
        name="description" 
        placeholder="Description" 
        value={form.description} 
        onChange={handleChange} 
        className="form-control" 
        rows="4" 
        required
      ></textarea>
    </div>

    {/* Buttons */}
    <div className="col-12 d-flex justify-content-end gap-2">
      <button type="submit" className="btn btn-success">Add Product</button>
      <button type="button" className="btn btn-secondary" onClick={close}>Cancel</button>
    </div>
  </div>
</form>

    </div>
  );
};

export default AddProductForm;
