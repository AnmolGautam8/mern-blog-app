import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState("");

  const navigate = useNavigate();

  const handleCreate = async (e) => {
    e.preventDefault();

    try {
      await API.post("/posts", {
        title,
        content,
        coverImage,
        category,
        tags,
      });

      navigate("/");
    } catch (error) {
      alert("Blog create nahi hua. Login/token check karo.");
    }
  };

  return (
    <div className="write-page">
      <form className="write-card" onSubmit={handleCreate}>
        <h2>Write New Blog</h2>

        <input placeholder="Blog title" onChange={(e) => setTitle(e.target.value)} required />

        <input placeholder="Cover image URL" onChange={(e) => setCoverImage(e.target.value)} />

        <input placeholder="Category e.g. Tech, Travel" onChange={(e) => setCategory(e.target.value)} />

        <input placeholder="Tags comma separated e.g. react,node,mongodb" onChange={(e) => setTags(e.target.value)} />

        <textarea placeholder="Write content..." rows="10" onChange={(e) => setContent(e.target.value)} required />

        <button type="submit">Publish Blog</button>
      </form>
    </div>
  );
}