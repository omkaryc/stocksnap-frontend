import React, { useState, useEffect } from "react";
import api from "../api/axiosInstance";
import AddProductForm from "./AddProductForm";
import { Modal, Button } from "react-bootstrap";
import '../styles/store-dashboard.css';

const BACKEND = "http://localhost:8080";

const StoreDashboard = () => {
  const [store, setStore] = useState({});
  const [products, setProducts] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [featured, setFeatured] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [storeRes, productsRes] = await Promise.all([
        api.get("/store-profile/me"),
        api.get("/products/me")
      ]);
      setStore(storeRes.data || {});
      setProducts(productsRes.data || []);
    } catch (err) {
      console.error("fetchData error", err);
      if (err.response?.status === 401) {
        window.location.href = "http://localhost:8080/oauth2/authorization/google";
        return;
      }
      setStore({});
      setProducts([]);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "https://accounts.google.com/Logout?continue=https://appengine.google.com/_ah/logout?continue=http://localhost:3000/";
  };

  const handleProductAdded = (newProduct) => {
    if (!newProduct) {
      fetchData();
      setShowAddModal(false);
      return;
    }
    setFeatured(newProduct);
    setProducts(prev => prev.some(p => p.id === newProduct.id) ? prev : [newProduct, ...prev]);
    setShowAddModal(false);
    setTimeout(() => setFeatured(null), 12000);
  };

  const handleDelete = async (productId) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      await api.delete(`/products/${productId}`);
      setProducts(prev => prev.filter(p => p.id !== productId));
      if (featured?.id === productId) setFeatured(null);
      if (selectedProduct?.id === productId) setSelectedProduct(null);
    } catch (err) {
      console.error(err);
      alert("Failed to delete product.");
    }
  };

  const openDetails = (product) => setSelectedProduct(product);
  const closeDetails = () => setSelectedProduct(null);

  const getImages = (product) => {
    if (!product) return [];
    const arr = product.imagePaths || product.images || [];
    return Array.isArray(arr) ? arr : [];
  };

  const imgSrc = (path) => {
    if (!path || typeof path !== "string") return null;
    if (path.startsWith("http://") || path.startsWith("https://")) return path;
    return `${BACKEND}${path.startsWith("/") ? "" : "/"}${path}`;
  };

  return (
    <div className="container mt-4 border border-primary">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h3 className="mb-0">{store.storeName || "Store"} Dashboard</h3>
          <small className="text-muted">{store.ownerName || ""}</small>
        </div>
        <div>
          <Button className="me-2" onClick={() => setShowAddModal(true)}>
            <i className="bi bi-plus-lg"></i> Add Product
          </Button>
          <Button variant="outline-secondary" onClick={fetchData}>Refresh</Button>
          <Button variant="outline-danger" className="ms-2" onClick={handleLogout}>Logout</Button>
        </div>
      </div>

      {/* Add Product Modal */}
      <Modal show={showAddModal} onHide={() => setShowAddModal(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Add Product</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <AddProductForm close={() => setShowAddModal(false)} onAdded={handleProductAdded} />
        </Modal.Body>
      </Modal>

      {/* Featured Product */}
      {featured && (
        <div className="featured-card card mb-4 shadow-sm animate-in" style={{ cursor: "pointer" }} onClick={() => openDetails(featured)}>
          <div className="row g-0">
            <div className="col-md-3">
              <div
                className="featured-img"
                style={{
                  backgroundImage: `url(${ imgSrc(getImages(featured)[0]) || '/placeholder.png' })`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  borderRadius: 6,
                  height: 140
                }}
              />
            </div>
            <div className="col-md-7">
              <div className="card-body">
                <div className="d-flex align-items-start justify-content-between">
                  <div>
                    <h4 className="mb-1">{featured.name}</h4>
                    <div className="mb-2">
                      <span className="badge bg-info me-2">{featured.brand || "Brand"}</span>
                      <span className="badge bg-light text-muted">{featured.category || "Category"}</span>
                    </div>
                    <p className="lead mb-1">
                      ₹{(featured.price ?? 0).toFixed(2)}
                      {featured.discount && <small className="text-success ms-2">({featured.discount})</small>}
                    </p>
                    <p className="text-muted mb-2 small">{featured.description || "No description"}</p>
                    <p className="text-muted mb-2 small">{featured.location || "No location"}</p>
                    <p className="text-muted mb-2 small">{featured.phoneNumber || "No phoneNumber"}</p>
                    <div className="mb-1 small">
                      <strong>Stock:</strong> {(featured.quantity ?? 0)} &nbsp; • &nbsp;
                      <strong>Expiry:</strong> {featured.expiryDate ? new Date(featured.expiryDate).toLocaleDateString() : "N/A"}
                    </div>
                  </div>
                  <div className="text-end me-3" onClick={e => e.stopPropagation()}>
                    <Button variant="outline-secondary" size="sm" className="mb-2" onClick={() => setFeatured(null)}>Dismiss</Button>
                    <Button variant="danger" size="sm" onClick={() => handleDelete(featured.id)}>Delete</Button>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-2 d-flex align-items-center justify-content-center p-3">
              <div className="price-box text-center">
                <div className="h5 mb-1">₹{Math.round(featured.price ?? 0)}</div>
                <small className="text-muted">Best price</small>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Product Grid */}
      <div className="row g-3">
        {products.filter(p => !featured || p.id !== featured.id).map(p => {
          const images = getImages(p);
          const firstSrc = imgSrc(images[0]);
          return (
            <div key={p.id} className="col-sm-6 col-md-4 col-lg-3">
              <div className="card product-card h-100 shadow-sm" style={{ cursor: "pointer" }}>
                <div className="card-img-top img-wrapper" onClick={() => openDetails(p)}>
                  <img src={firstSrc || "/placeholder.png"} alt={p.name} style={{ width: '100%', height: 241, objectFit: 'cover' }} />
                  {p.discount && <span className="badge discount-badge">-{p.discount}</span>}
                </div>
                <div className="card-body d-flex flex-column">
                  <h6 className="card-title">{p.name}</h6>
                  <p className="mb-1 text-muted small">{p.brand || ''} • {p.category || ''}</p>
                  <div className="mt-auto">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <div>
                        <strong>₹{(p.price ?? 0).toFixed(2)}</strong>
                        {p.discount && <small className="text-success ms-2">({p.discount})</small>}
                      </div>
                      <div className="text-muted small">Stock: {p.quantity ?? 0}</div>
                    </div>
                    <p className="small text-truncate">{p.description || "No description"}</p>
                    <p className="small text-truncate">{p.location || "No location"}</p>
                    <p className="small text-truncate">{p.phoneNumber || "No phoneNumber"}</p>
                    <div className="d-flex gap-2 mt-2">
                      <Button variant="outline-primary" size="sm" className="w-100" onClick={() => openDetails(p)}>Edit</Button>
                      <Button variant="outline-danger" size="sm" className="w-100" onClick={() => handleDelete(p.id)}>Delete</Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        {products.length === 0 && <div className="col-12"><div className="alert alert-info">No products yet — add your first product.</div></div>}
      </div>

      {/* Product Details Modal */}
      {selectedProduct && (
        <ProductDetailsModal
          product={selectedProduct}
          onClose={closeDetails}
          onDelete={() => handleDelete(selectedProduct.id)}
          onUpdated={(updated) => {
            setProducts(prev => prev.map(p => p.id === updated.id ? updated : p));
            if (featured?.id === updated.id) setFeatured(updated);
            setSelectedProduct(updated);
          }}
        />
      )}
    </div>
  );
};

export default StoreDashboard;
