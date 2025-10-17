import React, { useEffect, useState } from "react";
import api from "../api/axiosInstance";
import { useNavigate } from "react-router-dom";

export default function CompleteStoreProfileEdit() {
  const [user, setUser] = useState({});
  const [existingStore, setExistingStore] = useState(null);

  const [form, setForm] = useState({
    storeName: "",
    ownerName: "",
    email: "",
    contactNumber: "",
    address: "",
    city: "",
    liveLocationLink: "",
    openTime: "",
    closeTime: "",
    paymentMethods: {
      cash: false,
      upi: false,
      card: false,
      wallets: false,
    },
    homeDelivery: "no",
    instagram: "",
    facebook: "",
    whatsapp: "",
  });

  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  // load user and existing store profile
  useEffect(() => {
    api
      .get("/user")
      .then((res) => {
        const u = res.data || {};
        setUser(u);
        setForm((f) => ({
          ...f,
          ownerName: u.name || f.ownerName,
          email: u.email || f.email,
        }));
      })
      .catch((err) => console.error("fetch user error", err));

    api
      .get("/store-profile/me")
      .then((res) => {
        const s = res.data || null;
        if (!s) return; // no profile yet
        setExistingStore(s);

        // map backend shape into our form state
        setForm((f) => ({
          ...f,
          storeName: s.storeName || f.storeName,
          ownerName: s.ownerName || f.ownerName,
          email: s.email || f.email,
          contactNumber: s.contactNumber || f.contactNumber,
          address: s.address || f.address,
          city: s.city || f.city,
          liveLocationLink: s.liveLocationLink || f.liveLocationLink,
          openTime: s.businessHours?.open || f.openTime,
          closeTime: s.businessHours?.close || f.closeTime,
          paymentMethods: {
            cash: (s.paymentMethods || []).includes("cash"),
            upi: (s.paymentMethods || []).includes("upi"),
            card: (s.paymentMethods || []).includes("card"),
            wallets: (s.paymentMethods || []).includes("wallets"),
          },
          homeDelivery: s.homeDelivery ? "yes" : "no",
          instagram: s.socialLinks?.instagram || f.instagram,
          facebook: s.socialLinks?.facebook || f.facebook,
          whatsapp: s.socialLinks?.whatsapp || f.whatsapp,
        }));
      })
      .catch((err) => {
        // it's okay if profile doesn't exist yet
        console.warn("no existing store profile or fetch failed", err);
      });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handlePaymentToggle = (e) => {
    const { name, checked } = e.target;
    setForm((f) => ({
      ...f,
      paymentMethods: { ...f.paymentMethods, [name]: checked },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // basic validation (same as before)
    if (!form.storeName.trim()) return alert("Please enter store name");
    if (!form.contactNumber.trim()) return alert("Please enter contact number");
    if (!form.address.trim()) return alert("Please enter store address");
    if (!form.city.trim()) return alert("Please enter city");
    if (!form.liveLocationLink.trim()) return alert("Please enter Live Location Link");

    setSaving(true);
    try {
      const payload = {
        storeName: form.storeName,
        ownerName: form.ownerName,
        email: form.email,
        contactNumber: form.contactNumber,
        address: form.address,
        city: form.city,
        liveLocationLink: form.liveLocationLink,
        businessHours: { open: form.openTime, close: form.closeTime },
        paymentMethods: Object.keys(form.paymentMethods).filter((k) => form.paymentMethods[k]),
        homeDelivery: form.homeDelivery === "yes",
        socialLinks: {
          instagram: form.instagram,
          facebook: form.facebook,
          whatsapp: form.whatsapp,
        },
      };

      // If there's an existing store profile, update it; otherwise create new
      if (existingStore?.id) {
        const res = await api.put(`/store-profile/${existingStore.id}`, payload);
        console.log("updated:", res.data);
      } else {
        const res = await api.post("/store-profile/complete", payload);
        console.log("created:", res.data);
      }

      navigate("/store");
    } catch (err) {
      console.error(err);
      // Friendly error message; server may respond with structured JSON
      if (err.response?.data?.message) {
        alert("Failed: " + err.response.data.message);
      } else {
        alert("Failed to save store profile. See console for details.");
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex items-start justify-center">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-semibold mb-4 text-center">
          {existingStore ? "Edit Store Profile" : "Complete Store Profile"}
        </h2>

        <div className="flex items-center gap-4 mb-6">
          {user.picture && (
            <img src={user.picture} alt="owner" className="w-16 h-16 rounded-full object-cover" />
          )}
          <div>
            <div className="font-medium">{user.name || form.ownerName || "Store Owner"}</div>
            <div className="text-sm text-gray-500">{user.email || form.email}</div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-4">
            <label className="block">
              <div className="text-sm font-medium mb-1">Store Name *</div>
              <input
                name="storeName"
                value={form.storeName}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded-md"
                placeholder="Official name of the shop"
                required
              />
            </label>

            <div className="grid grid-cols-2 gap-4">
              <label className="block">
                <div className="text-sm font-medium mb-1">Store Owner Name</div>
                <input
                  name="ownerName"
                  value={form.ownerName}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border rounded-md"
                  placeholder="Owner full name"
                />
              </label>

              <label className="block">
                <div className="text-sm font-medium mb-1">Email ID</div>
                <input
                  name="email"
                  value={form.email}
                  readOnly
                  className="w-full px-3 py-2 border rounded-md bg-gray-100"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <label className="block">
                <div className="text-sm font-medium mb-1">Contact Number *</div>
                <input
                  name="contactNumber"
                  value={form.contactNumber}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border rounded-md"
                  placeholder="e.g. +91 98xxxxxxxx"
                  required
                />
              </label>

              <label className="block">
                <div className="text-sm font-medium mb-1">City *</div>
                <input
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border rounded-md"
                  placeholder="Enter city"
                  required
                />
              </label>

              <label className="block">
                <div className="text-sm font-medium mb-1">Live Location Link *</div>
                <input
                  name="liveLocationLink"
                  value={form.liveLocationLink}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border rounded-md"
                  placeholder="Enter Live Location Link"
                  required
                />
              </label>
            </div>

            <label className="block">
              <div className="text-sm font-medium mb-1">Store Address *</div>
              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                rows={3}
                className="w-full px-3 py-2 border rounded-md"
                placeholder="Street, area, city, state, pincode"
                required
              />
            </label>

            <div className="grid grid-cols-2 gap-4">
              <label className="block">
                <div className="text-sm font-medium mb-1">Opening Time</div>
                <input
                  type="time"
                  name="openTime"
                  value={form.openTime}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border rounded-md"
                />
              </label>

              <label className="block">
                <div className="text-sm font-medium mb-1">Closing Time</div>
                <input
                  type="time"
                  name="closeTime"
                  value={form.closeTime}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border rounded-md"
                />
              </label>
            </div>

            <fieldset className="p-3 border rounded-md">
              <legend className="text-sm font-medium mb-2">Payment Methods Supported</legend>
              <div className="flex flex-wrap gap-4">
                {["cash", "upi", "card", "wallets"].map((method) => (
                  <label key={method} className="inline-flex items-center gap-2">
                    <input
                      type="checkbox"
                      name={method}
                      checked={form.paymentMethods[method]}
                      onChange={handlePaymentToggle}
                    />
                    <span>{method.charAt(0).toUpperCase() + method.slice(1)}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="block">
              <div className="text-sm font-medium mb-1">Home Delivery Available</div>
              <select
                name="homeDelivery"
                value={form.homeDelivery}
                onChange={handleChange}
                className="w-48 px-3 py-2 border rounded-md"
              >
                <option value="no">No</option>
                <option value="yes">Yes</option>
              </select>
            </label>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              <label className="block">
                <div className="text-sm font-medium mb-1">Instagram (optional)</div>
                <input
                  name="instagram"
                  value={form.instagram}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border rounded-md"
                  placeholder="instagram handle or url"
                />
              </label>

              <label className="block">
                <div className="text-sm font-medium mb-1">Facebook (optional)</div>
                <input
                  name="facebook"
                  value={form.facebook}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border rounded-md"
                  placeholder="facebook page url"
                />
              </label>

              <label className="block">
                <div className="text-sm font-medium mb-1">WhatsApp (optional)</div>
                <input
                  name="whatsapp"
                  value={form.whatsapp}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border rounded-md"
                  placeholder="WhatsApp business number / link"
                />
              </label>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={saving}
                className="w-full py-2 rounded-xl bg-indigo-600 text-white font-medium"
              >
                {saving ? "Saving..." : existingStore ? "Update Store Profile" : "Save Store Profile"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
