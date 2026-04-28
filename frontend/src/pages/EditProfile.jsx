import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import API from "../services/api";

export default function EditProfile() {
  const { user, login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || "");
  const [avatar, setAvatar] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const [preview, setPreview] = useState(
    user?.avatar ? `http://localhost:5000${user.avatar}` : ""
  );

  const handleFile = (file) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Only image files allowed");
      return;
    }

    setAvatar(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleImageChange = (e) => {
    handleFile(e.target.files[0]);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);

    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);

    if (avatar) {
      formData.append("avatar", avatar);
    }

    try {
      const res = await API.put("/auth/profile", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      login(res.data);
      navigate("/profile");
    } catch (error) {
      alert("Profile update failed");
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleUpdate}>
        <h2>Edit Profile</h2>
        <p>Drag & drop image or choose from device.</p>

        {preview && (
          <img src={preview} alt="Preview" className="preview-img" />
        )}

        <div
          className={`drop-zone ${dragActive ? "drop-zone-active" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <p>📸 Drop your image here</p>
          <span>or</span>

          <label className="file-label">
            Choose Image
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              hidden
            />
          </label>
        </div>

        <input
          type="text"
          value={name}
          placeholder="Enter name"
          onChange={(e) => setName(e.target.value)}
          required
        />

        <button type="submit">Save Changes</button>
      </form>
    </div>
  );
}