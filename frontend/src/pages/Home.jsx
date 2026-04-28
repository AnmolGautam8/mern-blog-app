import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");

  const fetchPosts = async () => {
    const res = await API.get(`/posts?search=${search}`);
    setPosts(res.data);
  };

  useEffect(() => {
    fetchPosts();
  }, [search]);

  return (
    <div>
      <section className="hero-section">
        <p className="tag">MERN Blog Platform</p>
        <h1>Share your thoughts with the world.</h1>
        <p>Read, write, like, comment and manage blogs.</p>

        <input
          className="search-box"
          placeholder="Search blogs, categories or tags..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </section>

      <h2 className="section-title">Latest Blogs</h2>

      <div className="posts-grid">
        {posts.map((post) => (
          <div className="post-card" key={post._id}>
            {post.coverImage && <img src={post.coverImage} alt="" className="post-img" />}

            <span className="category">{post.category}</span>
            <h3>{post.title}</h3>
            <p>{post.content.slice(0, 130)}...</p>

            <div className="tags">
              {post.tags?.map((tag, index) => (
                <span key={index}>#{tag}</span>
              ))}
            </div>

            <div className="post-footer">
              <span>❤️ {post.likes?.length || 0}</span>
              <Link to={`/post/${post._id}`}>Read More</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}