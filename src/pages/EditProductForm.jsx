import React, { useEffect, useState } from "react";
import api from "../api/axiosInstance";
import { useNavigate, useParams } from "react-router-dom";

export default function EditProductPage({ productId: propProductId, onUpdated }) {
  const params = useParams();
  const productId = propProductId || params.id; // supports prop or route param
  const [user, setUser] = useState({});
  const [existingProduct, setExistingProduct] = useState(null);

  const [form, setForm] = useState({
    name: "",
    brand: "",
    price: "",
    discount: "",
    description: "",
    category: "",
    quantity: "",
    expiryDate: "",
    location: "",
    phoneNumber: ""
  });

  const [existingImages, setExistingImages] = useState([]); // imagePaths from backend
  const [files, setFiles] = useState([]); // new File[] to upload
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();

  // load user and product (if productId present)
  useEffect(() => {
    console.log(productId);
    api.get("/user")
      .then(res => {
        const u = res.data || {};
        setUser(u);
        // no product owner fields to prefill here, but kept for parity with store flow
      })
      .catch(err => console.error("fetch user error", err));

    if (!productId) {
      // no productId => create flow, show empty form
      setLoading(false);
      return;
    }
    
    api.get(`/products/${productId}`)
      .then(res => {
        const p = res.data;
        setExistingProduct(p);
        setForm({
          name: p.name || "",
          brand: p.brand || "",
          price: p.price ?? "",
          discount: p.discount || "",
          description: p.description || "",
          category: p.category || "",
          quantity: p.quantity ?? "",
          expiryDate: p.expiryDate ? p.expiryDate.split("T")[0] : "",
          location: p.location || "",
          phoneNumber: p.phoneNumber || ""
        });
        setExistingImages(p.imagePaths || p.images || []);
      })
      .catch(err => {
        console.warn("failed to load product", err);
        alert("Failed to load product. See console for details.");
      })
      .finally(() => setLoading(false));
  }, [productId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleFiles = (e) => {
    const list = e.target.files ? Array.from(e.target.files) : [];
    setFiles(list);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // basic validation
    if (!form.name.trim()) return alert("Please enter product name");
    if (form.price === "" || form.price == null) return alert("Please enter price");
    if (!form.category.trim()) return alert("Please enter category");
    if (form.quantity === "" || form.quantity == null) return alert("Please enter quantity");

    setSaving(true);
    try {
      // build multipart payload (product JSON + optional images)
      const fd = new FormData();
      fd.append("product", new Blob([JSON.stringify(form)], { type: "application/json" }));
      files.forEach(file => fd.append("images", file));

      let res;
      if (existingProduct?.id) {
        // update existing
        res = await api.put(`/products/update/${existingProduct.id}`, fd, {
          headers: { "Content-Type": "multipart/form-data" },
          withCredentials: true
        });
        console.log("updated product:", res.data);
      } else {
        // create new
        res = await api.post("/products/add", fd, {
          headers: { "Content-Type": "multipart/form-data" },
          withCredentials: true
        });
        console.log("created product:", res.data);
      }

      onUpdated && onUpdated(res.data);
      navigate("/store");
    } catch (err) {
      console.error("Failed to save product:", err);
      const msg = err.response?.data?.message || err.message || "Failed to save product";
      alert(msg);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex items-start justify-center">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-semibold mb-4 text-center">
          {existingProduct ? "Edit Product" : "Add Product"}
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Existing Images</label>
            <div>
              {(!existingImages || existingImages.length === 0) && <small className="text-muted d-block mb-2">No images</small>}
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {existingImages.map((src, i) => (
                  <img key={i} src={src} alt={`img-${i}`} style={{ width: 100, height: 100, objectFit: "cover", borderRadius: 6 }} />
                ))}
              </div>
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Upload New Images (optional)</label>
            <input type="file" multiple onChange={handleFiles} className="form-control" />
            <small className="text-muted">New uploads will replace existing images (backend behavior).</small>
          </div>

          <div className="grid gap-3">
            <input type="text" name="name" placeholder="Product Name" value={form.name} onChange={handleChange} required className="form-control" />
            <input type="text" name="brand" placeholder="Brand" value={form.brand} onChange={handleChange} className="form-control" />
            <input type="number" step="0.01" name="price" placeholder="Price" value={form.price} onChange={handleChange} required className="form-control" />
            <input type="text" name="discount" placeholder="Discount" value={form.discount} onChange={handleChange} className="form-control" />
            <input type="text" name="location" placeholder="Location" value={form.location} onChange={handleChange} className="form-control" />
            <input type="text" name="phoneNumber" placeholder="Phone Number" value={form.phoneNumber} onChange={handleChange} className="form-control" />
            <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} required className="form-control" />
            <input type="text" name="category" placeholder="Category" value={form.category} onChange={handleChange} required className="form-control" />
            <input type="number" name="quantity" placeholder="Quantity" value={form.quantity} onChange={handleChange} required className="form-control" />
            <input type="date" name="expiryDate" value={form.expiryDate} onChange={handleChange} className="form-control" />
          </div>

          <div className="pt-4 d-flex gap-2">
            <button type="submit" disabled={saving} className="btn btn-primary">
              {saving ? (existingProduct ? "Updating..." : "Saving...") : (existingProduct ? "Update Product" : "Add Product")}
            </button>

            <button type="button" className="btn btn-secondary" onClick={() => navigate("/store")}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
