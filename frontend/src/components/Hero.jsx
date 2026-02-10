import React, { useEffect, useState } from "react";
import axios from "axios";

export const Hero = () => {
  const [posts, setPosts] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Fetch posts
  const fetchPosts = async () => {
    try {
      const res = await axios.get("http://localhost:5002/api/posts");
      setPosts(res.data);
    } catch (error) {
      console.error("Error fetching public posts:", error);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Auto change post every 5 seconds
  useEffect(() => {
    if (posts.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % posts.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [posts]);

  if (posts.length === 0) return <div>Loading...</div>;

  const post = posts[currentIndex];

  // Alternate layout (even = text left, odd = image left)
  const isImageLeft = currentIndex % 2 !== 0;

  return (
    <div className="h-[160vh] w-full  items-center">
      <div
        className={`w-full h-[50%] flex ${
          isImageLeft ? "flex-row-reverse" : "flex-row"
        }`}
      >
        <div className="w-1/2 flex flex-col justify-center items-start pl-20 pr-10">
          <h1 className="text-5xl font-bold">{post.heading}</h1>

          <p className="pt-5 w-96">{post.description}</p>

          <button className="mt-5 py-2 px-8 bg-red-700 text-white rounded-full">
            Get Started
          </button>
        </div>

        <div className="w-1/2 flex justify-center items-center">
          {post.image && (
            <img
              src={post.image}
              alt="post"
              className="w-[80%] h-[60%] object-cover rounded-xl"
            />
          )}
        </div>
      </div>

      <div className='h-[50%] w-full flex justify-center items-center px-12' >
  <img
    src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
    alt="Banner"
    className='w-full h-full object-cover'
  />
</div>
    </div>
  );
};











