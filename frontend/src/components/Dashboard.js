import React, { useEffect, useState } from "react";
import axios from "axios";
import PostForm from "./PostForm";
import PostsList from "./PostsList";

const Dashboard = ({ token, onLogout }) => {
  const [posts, setPosts] = useState([]);
  const [editPost, setEditPost] = useState(null);
  const fetchPosts = async () => {
    try {
      const res = await axios.get("http://localhost:5002/api/posts", {
        headers: {
          Authorization: `Bearer ${token}`, // Include token in the request
        },
      });
      setPosts(res.data);
    } catch (error) {
      console.error("Error fetching posts:", error);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
<div className="min-h-screen bg-gray-100 p-6">
  {/* Header */}
  <div className="flex items-center justify-between mb-6 bg-white shadow-md rounded-lg px-6 py-4">
    <h1 className="text-2xl font-bold text-gray-800">
      Admin Dashboard
    </h1>

    <button
      onClick={onLogout}
      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md font-medium transition"
    >
      Logout
    </button>
  </div>

  {/* Content Grid */}
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
    
    {/* Left Section - Post Form */}
    <div className="lg:col-span-1 bg-white shadow-md rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-700">
        {editPost ? "Edit Post" : "Create New Post"}
      </h2>

      <PostForm
        token={token}
        onPostCreated={fetchPosts}
        editPost={editPost}
        setEditPost={setEditPost}
      />
    </div>

    {/* Right Section - Posts List */}
    <div className="lg:col-span-2 bg-white shadow-md rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-700">
        All Posts
      </h2>

      <PostsList
        posts={posts}
        fetchPosts={fetchPosts}
        setEditPost={setEditPost}
      />
    </div>
  </div>
</div>

  );
};

export default Dashboard;
