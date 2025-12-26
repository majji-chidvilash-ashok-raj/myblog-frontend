import React, { useEffect, useState } from "react";
import api from "../api/axios";
import "./UserDashboard.css";

export default function UserDashboard() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await api.get("/blogs", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        setBlogs(res.data.blogs || []);
      } catch (err) {
        setError("Failed to load blogs");
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  if (loading) {
    return <h3 className="loading">Loading blogs...</h3>;
  }

  return (
    <div className="user-dashboard">
      <h2 className="dashboard-title">Welcome to Blog Feed</h2>

      {error && <div className="error-box">{error}</div>}

      <div className="blogs-container">
        {blogs.length === 0 ? (
          <p className="no-blogs">No blogs available</p>
        ) : (
          blogs.map((blog) => (
            <div className="blog-card" key={blog._id}>
              <h3 className="blog-title">{blog.title}</h3>
              <p className="blog-description">{blog.description}</p>

              <div className="blog-footer">
                <span>
                  📅{" "}
                  {blog.createdAt
                    ? new Date(blog.createdAt).toLocaleDateString()
                    : "N/A"}
                </span>

                {blog.author?.username && (
                  <span>✍️ {blog.author.username}</span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
