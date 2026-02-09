import React from 'react';

const PostsList = ({ posts }) => {
  return (
    <div>
      <h2>Posts</h2>
      {posts.map((post) => (
        <div key={post._id} style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px' }}>
          <h3>{post.heading}</h3>
          <p>{post.description}</p>
          {post.image && <img src={`http://localhost:5000/${post.image}`} alt={post.heading} style={{ maxWidth: '200px' }} />}
          <p>{new Date(post.createdAt).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
};

export default PostsList;