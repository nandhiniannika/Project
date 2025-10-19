import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Account.css";

function Account() {
  const storedUser = JSON.parse(localStorage.getItem("user")) || {};
  const [user, setUser] = useState(storedUser);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUser({ ...user, photo: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    localStorage.setItem("user", JSON.stringify(user));
    alert("Profile updated successfully!");
  };

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="account-container">
      <div className="profile-card">
        <div className="profile-top">
          <div className="user-info">
            <h2>{user.name || "User"}</h2>
            <p>{user.email}</p>
          </div>
          <div className="profile-photo-wrapper">
            <label htmlFor="photo-upload">
              <img
                src={user.photo || "https://nealschaffer.com/wp-content/uploads/c7faef86-f40f-4736-a20d-6f3369696ae8.webp"}
                alt="Profile"
                className="profile-pic"
              />
            </label>
            <input
              type="file"
              id="photo-upload"
              accept="image/*"
              onChange={handlePhotoChange}
              style={{ display: "none" }}
            />
          </div>
        </div>

        <div className="account-details">
          <label>Full Name:</label>
          <input name="name" value={user.name || ""} onChange={handleChange} />
          <label>Company:</label>
          <input name="company" value={user.company || ""} onChange={handleChange} />
          <label>Phone:</label>
          <input name="phone" value={user.phone || ""} onChange={handleChange} />
        </div>

        <button className="btn primary" onClick={handleSave}>Save Changes</button>
        <button className="btn secondary" onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}

export default Account;
