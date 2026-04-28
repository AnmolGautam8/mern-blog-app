import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    content: "",
    coverImage: "",
    category: "",
    tags: "",
  });

  useEffect(() => {
    const fetchPost = async () => {
      const res = await API.get(`/posts/${id}`);

      setForm({
        title: res.data.title || "",
        content: res.data.content || "",
        coverImage: res.data.coverImage || "",
        category: res.data.category || "",
        tags: res.data.tags?.join(", ") || "",
      });
    };

    fetchPost();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    await API.put(`/posts/${id}`, form);
    navigate(`/post/${id}`);
  };

  const handleDelete = async () => {
    if (!confirm("Delete this blog?")) return;

    await API.delete(`/posts/${id}`);
    navigate("/");
  };

  return (
    <div className="write-page">
      <form className="write-card" onSubmit={handleUpdate}>
        <h2>Edit Blog</h2>

        <input name="title" value={form.title} onChange={handleChange} />

        <input name="coverImage" value={form.coverImage} onChange={handleChange} />

        <input name="category" value={form.category} onChange={handleChange} />

        <input name="tags" value={form.tags} onChange={handleChange} />

        <textarea name="content" rows="10" value={form.content} onChange={handleChange} />

        <button type="submit">Update Blog</button>

        <button type="button" onClick={handleDelete} className="danger-btn">
          Delete Blog
        </button>
      </form>
    </div>
  );
}