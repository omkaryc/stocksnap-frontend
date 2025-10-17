import React, { useState, useMemo } from "react";
import axios from "axios";
import { FaSearch, FaMapMarkerAlt, FaSignOutAlt } from "react-icons/fa";

import "../styles/search.css"

const BACKEND = "http://localhost:8080";

function getImages(product) {
  if (!product) return [];
  if (Array.isArray(product.images) && product.images.length)
    return product.images;
  if (Array.isArray(product.imagePaths) && product.imagePaths.length)
    return product.imagePaths;
  if (Array.isArray(product.photos) && product.photos.length)
    return product.photos;
  if (typeof product.images === "string" && product.images)
    return [product.images];
  if (product.image)
    return Array.isArray(product.image) ? product.image : [product.image];
  return [];
}

function imgSrc(path) {
  if (!path) return null;
  if (typeof path === "string") {
    if (/^https?:\/\//i.test(path)) return path;
    const normalized = path.startsWith("/") ? path : `/${path}`;
    return `${BACKEND.replace(/\/$/, "")}${normalized}`;
  }
  if (path.url)
    return /^https?:\/\//i.test(path.url)
      ? path.url
      : `${BACKEND.replace(/\/$/, "")}/${path.url.replace(/^\//, "")}`;
  if (path.path)
    return `${BACKEND.replace(/\/$/, "")}/${path.path.replace(/^\//, "")}`;
  return null;
}

function normalizeResponse(data) {
  if (!data) return [];
  if (Array.isArray(data)) return data;
  if (data?.products && Array.isArray(data.products)) return data.products;
  if (data?.data && Array.isArray(data.data)) return data.data;
  if (data?.result && Array.isArray(data.result)) return data.result;
  return [];
}

// Haversine formula
function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// Geocode city to lat/lng
async function geocodeCity(city) {
  if (!city) return null;
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
        city
      )}&format=json&limit=1`
    );
    const data = await res.json();
    console.log("Geocode data for city", city, data);
    if (data.length > 0)
      return { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) };
    return null;
  } catch (err) {
    console.error("Geocoding error:", err);
    return null;
  }
}

// Extract lat/lng from product
function extractLatLng(product) {
  if (!product) return null;
  const candidates = [
    { lat: product.lat, lng: product.lng },
    { lat: product.latitude, lng: product.longitude },
    { lat: product.store?.latitude, lng: product.store?.longitude },
  ];
  for (const c of candidates)
    if (c.lat != null && c.lng != null) return { lat: c.lat, lng: c.lng };
  return null;
}
  const handleLogout = () => {
  // 1. Clear frontend storage if needed
  localStorage.clear();

  // 2. Redirect to Google logout and then back to your React app
  window.location.href = "https://accounts.google.com/Logout?continue=https://appengine.google.com/_ah/logout?continue=http://localhost:3000/";
};

export default function Search() {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [radiusKm, setRadiusKm] = useState(10);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sortOrder, setSortOrder] = useState("none");

  const handleSearch = async () => {
    if (!city) {
      alert("Please enter your city/town");
      return;
    }
    setLoading(true);

    try {
      const params = new URLSearchParams();
      if (name) params.append("name", name);

      // Fetch products
      const res = await axios.get(`${BACKEND}/api/search`, { params });
      const arr = normalizeResponse(res.data);

      // Geocode user city
      const userCoords = await geocodeCity(city);
      if (!userCoords) {
        alert("Could not get coordinates for your city");
        setLoading(false);
        return;
      }
      console.log("User coordinates:", userCoords);

      const processed = await Promise.all(
        arr.map(async (p) => {
          let coords = extractLatLng(p);
          if (!coords && (p.location || p.store?.city)) {
            coords = await geocodeCity(p.location || p.store?.city);
          }
          const distanceKm = coords
            ? haversineKm(
                userCoords.lat,
                userCoords.lng,
                coords.lat,
                coords.lng
              )
            : null;
          console.log(
            `Product: ${p.name}, coords:`,
            coords,
            "distanceKm:",
            distanceKm
          );
          return { ...p, _distanceKm: distanceKm ,coords: coords};
        })
      );

      const filtered = processed.filter(
        (p) => p._distanceKm != null && p._distanceKm <= radiusKm
      );
      console.log("Filtered products:", filtered);
      setResults(filtered);
    } catch (err) {
      console.error("Search error:", err);
      alert("Error while fetching products. Check console.");
    } finally {
      setLoading(false);
    }
  };

  const sortedResults = useMemo(() => {
    if (!results || sortOrder === "none") return results;
    const copy = [...results];
    const getPrice = (p) => {
      const v = p?.price;
      if (typeof v === "number") return v;
      if (typeof v === "string") {
        const cleaned = v.replace(/[^\d.-]/g, "");
        const n = parseFloat(cleaned);
        return Number.isFinite(n) ? n : 0;
      }
      return 0;
    };
    if (sortOrder === "price-asc")
      copy.sort((a, b) => getPrice(a) - getPrice(b));
    if (sortOrder === "price-desc")
      copy.sort((a, b) => getPrice(b) - getPrice(a));
    return copy;
  }, [results, sortOrder]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-8 px-4 ">
     <h2 className="text-center mt-5 fw-bold">Explore Offline Products Around You</h2>
     <p className="text-center mb-4"> Compare offline product prices without leaving home</p>
    {/* Professional search card */}
<div className="search-card w-100 mb-4">
  <div className="search-grid">
    {/* Product name */}
    <div className="form-group">
      <label className="form-label">Product name</label>
      <div className="input-with-icon">
        <span className="icon"><FaSearch /></span>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Redmi Note 12, LED Ring Light..."
          className="form-control"
        />
      </div>
    </div>

    {/* City */}
    <div className="form-group">
      <label className="form-label">City / Town</label>
      <div className="input-with-icon">
        <span className="icon"><FaMapMarkerAlt /></span>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter your city"
          className="form-control"
        />
      </div>
    </div>

    {/* Radius */}
    <div className="form-group">
      <label className="form-label">Radius</label>
      <select
        value={radiusKm}
        onChange={(e) => setRadiusKm(Number(e.target.value))}
        className="form-select"
      >
        <option value={10}>Nearby 10 km</option>
        <option value={20}>Nearby 20 km</option>
        <option value={40}>Nearby 40 km</option>
        <option value={50}>Nearby 50 km</option>
        <option value={100}>Nearby 100 km</option>
      </select>
    </div>

    {/* Sort */}
    <div className="form-group">
      <label className="form-label">Sort</label>
      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
        className="form-select"
      >
        <option value="none">Default</option>
        <option value="price-asc">Price: Low → High</option>
        <option value="price-desc">Price: High → Low</option>
      </select>
    </div>

    {/* Actions */}
    <div className="form-group form-actions">
      <label className="form-label invisible">Actions</label>
      <div className="d-flex gap-2 align-items-center">
        <button
          onClick={handleSearch}
          className="btn btn-primary btn-search d-flex align-items-center"
        >
          <FaSearch className="me-2" />
          Search
        </button>

        <button
          className="btn btn-outline-secondary btn-clear"
          onClick={() => { setName(""); setCity(""); setRadiusKm(10); setSortOrder("none"); }}
          title="Clear"
        >
          Clear
        </button>

        <button
          className="btn btn-danger ms-auto btn-logout d-flex align-items-center"
          onClick={handleLogout}
        >
          <FaSignOutAlt className="me-2" />
          Logout
        </button>
      </div>
    </div>
  </div>
</div>


      {loading && <p className="text-gray-500">Searching...</p>}

      <div className="w-full max-w-6xl">
        <div className="row g-3">
          {(!sortedResults || sortedResults.length === 0) && !loading && (
            <div className="col-12">
              <p className="text-gray-500 text-center">No products found.</p>
            </div>
          )}

       {(sortedResults || []).map((p) => (
  <div
    key={p.id || p._id || JSON.stringify(p).slice(0, 10)}
    className="col-sm-12 col-md-6 col-lg-4"
  >
    <div
      className="card product-card h-100 shadow-sm p-3"
      style={{ cursor: "pointer", borderRadius: "12px" }}
    >
      {/* Product Image */}
      <div className="card-img-top img-wrapper mb-3">
        <img
          src={imgSrc(getImages(p)[0]) || "/placeholder.png"}
          alt={p.name || "Unnamed Product"}
          style={{ width: "100%", height: 180, objectFit: "cover", borderRadius: "8px" }}
        />
      </div>

      {/* Product Details */}
      <div className="card-body p-2">
        <h5 className="font-bold mb-1">{p.name || "Unnamed Product"}</h5>
        {p.brand && <p className="text-sm text-gray-600 mb-1">Brand: {p.brand}</p>}
        {p.category && <p className="text-sm text-gray-600 mb-1">Category: {p.category}</p>}
        {p.price != null && <p className="text-sm mb-1">Price: ₹{p.price}</p>}
        {p.discount && <p className="text-sm text-green-600 mb-1">Discount: {p.discount}</p>}
        {p.quantity != null && <p className="text-sm mb-1">Available Quantity: {p.quantity}</p>}
        {p.description && <p className="text-sm text-gray-700 mb-2">{p.description}</p>}

<div className="flex gap-2 mb-2 ml-3">
  {/* WhatsApp Button */}
  {p.store?.contactNumber && (
    <a
      href={`https://wa.me/${p.store.contactNumber}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <button className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 btn btn-success m-3">
        WhatsApp
      </button>
    </a>
  )}

  {/* Call Button */}
  {p.store?.contactNumber && (
    <a href={`tel:${p.store.contactNumber}`}>
      <button className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 btn btn-success">
        Call
      </button>
    </a>
  )}
</div>



        {p._distanceKm != null && (
          <p className="text-xs text-gray-500">Distance: {p._distanceKm.toFixed(2)} km</p>
        )}
      </div>

     {p.store?.liveLocationLink ? (
  <a href={p.store.liveLocationLink} target="_blank" rel="noopener noreferrer">
    <button className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 btn btn-success">
      📍 Live Location
    </button>
  </a>
) : (
  <span className="text-gray-500 italic">No live location added</span>
)}



    </div>
  </div>
))}

        </div>
      </div>
    </div>
  );
}
