import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./AdminDashboard.css";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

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

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleCreateBlog = async (e) => {
    e.preventDefault();
    try {
      await api.post(
        "/blogs/add",
        { title, description },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      setSuccess("Blog created successfully!");
      setError("");
      setTitle("");
      setDescription("");
      fetchBlogs();
    } catch (err) {
      setSuccess("");
      setError(err.response?.data?.message || "Error creating blog");
    }
  };

  const handleDeleteBlog = async (id) => {
    try {
      await api.delete(`/blogs/delete/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setSuccess("Blog deleted successfully!");
      fetchBlogs();
    } catch (err) {
      setError("Failed to delete blog");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  if (loading) {
    return <h3 className="loading">Loading admin dashboard…</h3>;
  }

  return (
    <div className="admin-dashboard">
      <h2 className="admin-title">Admin Dashboard</h2>

      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>

      <div className="create-section">
        <h3>Create New Blog</h3>

        <form className="create-form" onSubmit={handleCreateBlog}>
          <input
            type="text"
            placeholder="Blog Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <textarea
            placeholder="Blog Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />

          <button className="create-btn" type="submit">
            Create Blog
          </button>
        </form>

        {success && <div className="success-box">{success}</div>}
        {error && <div className="error-box">{error}</div>}
      </div>

      <h3 className="list-title">All Blogs</h3>

      <div className="blogs-container">
        {blogs.length === 0 ? (
          <p className="no-blogs">No blogs found</p>
        ) : (
          blogs.map((blog) => (
            <div className="blog-card" key={blog._id}>
              <h3>{blog.title}</h3>
              <p>{blog.description}</p>

              <div className="blog-info">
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

              <button
                className="delete-btn"
                onClick={() => handleDeleteBlog(blog._id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
