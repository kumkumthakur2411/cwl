import React from "react";
import axios from "axios";

const PostsList = ({ posts, fetchPosts, setEditPost }) => {
  const token = localStorage.getItem("token");

  // Delete Post
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;
  
    try {
      const token = localStorage.getItem("token"); // Retrieve the token
      await axios.delete(`http://localhost:5002/api/posts/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`, // Include the token in the request
        },
      });
  
      fetchPosts(); // Refresh the posts list
    } catch (error) {
      console.error("Error deleting post:", error.response?.data || error.message);
      alert("Failed to delete the post. Please try again.");
    }
  };
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Posts</h2>

      {posts.map((post) => (
        <div
          key={post._id}
          className="bg-white p-4 mb-4 rounded shadow"
        >
          <h3 className="text-xl font-semibold">{post.heading}</h3>
          <p className="mt-2">{post.description}</p>

          {post.image && (
            <img
              src={`http://localhost:5002/${post.image}`}
              alt=""
              className="w-48 mt-3 rounded"
            />
          )}

          <p className="text-xs text-gray-500 mt-2">
            {new Date(post.createdAt).toLocaleString()}
          </p>

          {/* Admin Buttons */}
          <div className="mt-4 flex gap-3">
            <button
              onClick={() => setEditPost(post)}
              className="bg-blue-600 text-white px-4 py-1 rounded"
            >
              Edit
            </button>

            <button
              onClick={() => handleDelete(post._id)}
              className="bg-red-600 text-white px-4 py-1 rounded"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PostsList;


