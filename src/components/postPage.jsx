import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import CreatePostForm from '../components/CreatePostForm';
import ReactionButtons from '../components/ReactionButtons';

const PostsPage = () => {
  const { posts, users } = useAppContext();

  const getAuthorName = (userId) =>
    users.find((u) => u.id === userId)?.name || 'Unknown Author';

  return (
    <div className="posts-list">
      <CreatePostForm />

      {posts.map((post) => (
        <article key={post.id} className="post">
          <h3>{post.title}</h3>
          <p className="post-author">by {getAuthorName(post.userId)}</p>
          <p>{post.content}</p>
          <ReactionButtons post={post} />
          <Link to={`/posts/${post.id}`} className="button">
            View Post
          </Link>
        </article>
      ))}
    </div>
  );
};

export default PostsPage;
