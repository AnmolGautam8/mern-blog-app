import { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";

export default function PostDetails() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);

  const [post, setPost] = useState(null);
  const [comment, setComment] = useState("");

  const fetchPost = async () => {
    const res = await API.get(`/posts/${id}`);
    setPost(res.data);
  };

  useEffect(() => {
    fetchPost();
  }, [id]);

  const handleLike = async () => {
    if (!user) return alert("Login first");
    await API.put(`/posts/${id}/like`);
    fetchPost();
  };

  const handleComment = async (e) => {
    e.preventDefault();

    if (!user) return alert("Login first");

    await API.post(`/posts/${id}/comment`, { text: comment });
    setComment("");
    fetchPost();
  };

  if (!post) return <h2 className="center-text">Loading...</h2>;

  const isAuthor = user?._id === post.author?._id || user?.id === post.author?._id;

  return (
    <div className="details-card">
      {post.coverImage && <img src={post.coverImage} alt="" className="details-img" />}

      <span className="category">{post.category}</span>
      <h1>{post.title}</h1>
      <p className="author">By {post.author?.name}</p>

      <div className="tags">
        {post.tags?.map((tag, index) => (
          <span key={index}>#{tag}</span>
        ))}
      </div>

      <p className="details-content">{post.content}</p>

      <button onClick={handleLike} className="like-btn">
        ❤️ Like {post.likes?.length}
      </button>

      {isAuthor && (
        <Link to={`/edit/${post._id}`} className="edit-link">
          Edit Blog
        </Link>
      )}

      <div className="comments-section">
        <h2>Comments</h2>

        <form onSubmit={handleComment}>
          <input
            placeholder="Write comment..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            required
          />
          <button type="submit">Comment</button>
        </form>

        {post.comments?.map((c) => (
          <div className="comment" key={c._id}>
            <strong>{c.user?.name}</strong>
            <p>{c.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}