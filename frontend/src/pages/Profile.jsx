import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import API from "../services/api";

export default function Profile() {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({
    posts: 0,
    likes: 0,
    comments: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      if (!user) return;

      try {
        const res = await API.get("/posts/my-posts");

        const myPosts = res.data;

        const totalLikes = myPosts.reduce(
          (sum, post) => sum + (post.likes?.length || 0),
          0
        );

        const totalComments = myPosts.reduce(
          (sum, post) => sum + (post.comments?.length || 0),
          0
        );

        setStats({
          posts: myPosts.length,
          likes: totalLikes,
          comments: totalComments,
        });
      } catch (error) {
        console.log(error);
      }
    };

    fetchStats();
  }, [user]);

  if (!user) return <h2 className="center-text">Please login first.</h2>;

  return (
    <div className="profile-wrapper">
      <div className="profile-card-advanced">
        <div className="profile-cover"></div>

       <div className="profile-avatar">
  {user?.avatar ? (
    <img
      src={`http://localhost:5000${user.avatar}`}
      alt="avatar"
    />
  ) : (
    user.name?.charAt(0).toUpperCase()
  )}
</div>

        <div className="profile-content">
          <h2>{user.name}</h2>
          <p>{user.email}</p>

          <div className="profile-badges">
            <span>✍️ Writer</span>
            <span>🚀 Active User</span>
          </div>

          <div className="profile-stats">
            <div>
              <h3>{stats.posts}</h3>
              <p>Posts</p>
            </div>
            <div>
              <h3>{stats.likes}</h3>
              <p>Likes</p>
            </div>
            <div>
              <h3>{stats.comments}</h3>
              <p>Comments</p>
            </div>
          </div>

          <div className="profile-actions">
            <Link to="/edit-profile" className="profile-main-btn">
  Edit Profile
</Link>
            <Link to="/my-posts" className="profile-link-btn">
              My Blogs
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}