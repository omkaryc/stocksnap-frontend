import React, { useState, useEffect } from "react";
import api from "../api/axiosInstance";
import { useNavigate } from "react-router-dom";

const CompleteStoreProfile = () => {
  const [form, setForm] = useState({
    storeName: "", contactNumber: "", address: "", 
    businessHours: { open: "", close: "" }, paymentMethods: [], 
    homeDelivery: false, socialLinks: { instagram: "", facebook: "", whatsapp: "" }
  });
  const [user, setUser] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/api/store-profile/me").then(res => setUser(res.data));
  }, []);

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    if (name === "homeDelivery") setForm({...form, homeDelivery: checked});
    else if (name === "open" || name === "close") setForm({...form, businessHours:{...form.businessHours, [name]: value}});
    else if (name === "paymentMethods") setForm({...form, paymentMethods: value.split(",")});
    else if (["instagram","facebook","whatsapp"].includes(name)) setForm({...form, socialLinks:{...form.socialLinks,[name]:value}});
    else setForm({...form, [name]: value});
  };

  const handleSubmit = async e => {
    e.preventDefault();
    await api.post("/api/store-profile/complete", form);
    navigate("/store-dashboard");
  };

  return (
    <div className="container mt-5">
      <h4>Complete Store Profile</h4>
      <form onSubmit={handleSubmit}>
        <input type="text" name="storeName" placeholder="Store Name" value={form.storeName} onChange={handleChange} required />
        <input type="text" name="contactNumber" placeholder="Contact Number" value={form.contactNumber} onChange={handleChange} required />
        <textarea name="address" placeholder="Address" value={form.address} onChange={handleChange} required />
        <input type="time" name="open" value={form.businessHours.open} onChange={handleChange} required />
        <input type="time" name="close" value={form.businessHours.close} onChange={handleChange} required />
        <input type="text" name="paymentMethods" placeholder="Payment Methods (comma separated)" value={form.paymentMethods} onChange={handleChange} />
        <label>
          Home Delivery
          <input type="checkbox" name="homeDelivery" checked={form.homeDelivery} onChange={handleChange} />
        </label>
        <input type="text" name="instagram" placeholder="Instagram" value={form.socialLinks.instagram} onChange={handleChange} />
        <input type="text" name="facebook" placeholder="Facebook" value={form.socialLinks.facebook} onChange={handleChange} />
        <input type="text" name="whatsapp" placeholder="WhatsApp" value={form.socialLinks.whatsapp} onChange={handleChange} />
        <button type="submit" className="btn btn-primary mt-2">Complete Profile</button>
      </form>
    </div>
  );
};

export default CompleteStoreProfile;
