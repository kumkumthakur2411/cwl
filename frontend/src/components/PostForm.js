import React, { useState, useEffect } from "react"; // Add useEffect to the import
import axios from "axios";

const PostForm = ({ token, onPostCreated, editPost, setEditPost }) => {
  const [heading, setHeading] = useState(editPost?.heading || "");
  const [description, setDescription] = useState(editPost?.description || "");
  const [image, setImage] = useState(editPost?.image || "");

  useEffect(() => {
    if (editPost) {
      setHeading(editPost.heading);
      setDescription(editPost.description);
      setImage(editPost.image);
    }
  }, [editPost]);

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    try {
      if (editPost) {
        // Update existing post
        await axios.put(
          `http://localhost:5002/api/posts/${editPost._id}`,
          { heading, description, image },
          {
            headers: {
              Authorization: `Bearer ${token}`, // Include the token in the request
            },
          }
        );
        setEditPost(null); // Clear the edit state
      } else {
        // Create new post
        await axios.post(
          "http://localhost:5002/api/posts",
          { heading, description, image },
          {
            headers: {
              Authorization: `Bearer ${token}`, // Include the token in the request
            },
          }
        );
      }
  
      setHeading("");
      setDescription("");
      setImage("");
      onPostCreated(); // Refresh the posts list
    } catch (error) {
      console.error("Error submitting post:", error.response?.data || error.message);
      alert("Failed to submit the post. Please try again.");
    }
  };

  return (
<form onSubmit={handleSubmit} className="space-y-4">
  {/* Heading */}
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">
      Heading
    </label>
    <input
      type="text"
      placeholder="Enter heading"
      value={heading}
      onChange={(e) => setHeading(e.target.value)}
      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
      required
    />
  </div>

  {/* Description */}
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">
      Description
    </label>
    <textarea
      placeholder="Enter description"
      value={description}
      onChange={(e) => setDescription(e.target.value)}
      rows="4"
      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
      required
    />
  </div>

  {/* Image URL */}
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">
      Image URL
    </label>
    <input
      type="text"
      placeholder="Enter image URL"
      value={image}
      onChange={(e) => setImage(e.target.value)}
      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
    />
  </div>

  {/* Buttons */}
  <div className="flex gap-3 pt-2">
    <button
      type="submit"
      className={`px-5 py-2 rounded-md text-white font-medium transition ${
        editPost
          ? "bg-green-600 hover:bg-green-700"
          : "bg-indigo-600 hover:bg-indigo-700"
      }`}
    >
      {editPost ? "Update Post" : "Create Post"}
    </button>

    {editPost && (
      <button
        type="button"
        onClick={() => setEditPost(null)}
        className="px-5 py-2 rounded-md bg-gray-400 hover:bg-gray-500 text-white font-medium transition"
      >
        Cancel
      </button>
    )}
  </div>
</form>

  );
};

export default PostForm;