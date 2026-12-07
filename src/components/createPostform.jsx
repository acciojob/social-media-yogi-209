import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const CreatePostForm = () => {
  const { users, addPost } = useAppContext();
  const [title, setTitle] = useState('');
  const [userId, setUserId] = useState(users[0]?.id || '1');
  const [content, setContent] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    addPost({
      title: title.trim(),
      content: content.trim(),
      userId,
    });

    setTitle('');
    setContent('');
  };

  return (
    <section className="create-post-section">
      <h2>Add a New Post</h2>
      <form onSubmit={handleSubmit} className="create-post-form">
        <div>
          <label htmlFor="postTitle">Post Title:</label>
          <input
            id="postTitle"
            name="postTitle"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter post title"
          />
        </div>

        <div>
          <label htmlFor="postAuthor">Author:</label>
          <select
            id="postAuthor"
            name="postAuthor"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
          >
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="postContent">Content:</label>
          <textarea
            id="postContent"
            name="postContent"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind?"
          />
        </div>

        <button type="submit" className="button">
          Save Post
        </button>
      </form>
    </section>
  );
};

export default CreatePostForm;
