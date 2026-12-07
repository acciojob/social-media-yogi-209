import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import ReactionButtons from '../components/ReactionButtons';

const SinglePostPage = () => {
  const { postId } = useParams();
  const { posts, users, updatePost } = useAppContext();

  const post = posts.find((p) => p.id === postId);

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(post ? post.title : '');
  const [content, setContent] = useState(post ? post.content : '');

  useEffect(() => {
    if (post) {
      setTitle(post.title);
      setContent(post.content);
    }
  }, [post]);

  if (!post) {
    return (
      <section className="post">
        <h2>Post not found!</h2>
      </section>
    );
  }

  const authorName =
    users.find((u) => u.id === post.userId)?.name || 'Unknown Author';

  const handleSave = (e) => {
    e.preventDefault();
    updatePost(post.id, {
      title,
      content,
    });
    setIsEditing(false);
  };

  return (
    <section className="post">
      {!isEditing ? (
        <>
          <h2>{post.title}</h2>
          <p className="post-author">by {authorName}</p>
          <p>{post.content}</p>
          <ReactionButtons post={post} />
          <button
            type="button"
            className="button"
            onClick={() => setIsEditing(true)}
          >
            Edit Post
          </button>
        </>
      ) : (
        <form onSubmit={handleSave} className="edit-post-form">
          <h2>Edit Post</h2>
          <div>
            <label htmlFor="postTitle">Title:</label>
            <input
              id="postTitle"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="postContent">Content:</label>
            <textarea
              id="postContent"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
          <button type="submit" className="button">
            Save Post
          </button>
        </form>
      )}
    </section>
  );
};

export default SinglePostPage;
