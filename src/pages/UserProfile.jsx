import React, { useState, useEffect } from "react";
import api from "../api/axiosInstance";

const UserProfile = () => {
  const [user, setUser] = useState({});

  useEffect(() => {
    api.get("/user")
      .then(res => setUser(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header text-center">
              <h3>Shop Owner Profile</h3>
            </div>
            <div className="card-body">
              <div className="text-center mb-4">
                {user.picture && (
                  <img
                    src={user.picture}
                    alt="Profile"
                    className="rounded-circle"
                    width="100"
                  />
                )}
                <h4 className="mt-3">{user.name}</h4>
              </div>

              <div className="row">
                <div className="col-md-6">
                  <h5>Basic Information</h5>
                  <p><strong>Email:</strong> {user.email}</p>
                  <p><strong>Phone:</strong> {user.phone || "Not provided"}</p>
                </div>
                <div className="col-md-6">
                  <h5>Additional Information</h5>
                  <p><strong>Address:</strong> {user.address || "Not provided"}</p>
                  <p><strong>Preferences:</strong> {user.preferences || "Not specified"}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
