import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

export default function MyPosts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchMyPosts = async () => {
      const res = await API.get("/posts/my-posts");
      setPosts(res.data);
    };

    fetchMyPosts();
  }, []);

  return (
    <div>
      <h2 className="section-title">My Blogs</h2>

      <div className="posts-grid">
        {posts.map((post) => (
          <div className="post-card" key={post._id}>
            {post.coverImage && <img src={post.coverImage} alt="" className="post-img" />}

            <h3>{post.title}</h3>
            <p>{post.content.slice(0, 120)}...</p>

            <div className="post-footer">
              <Link to={`/post/${post._id}`}>View</Link>
              <Link to={`/edit/${post._id}`}>Edit</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}