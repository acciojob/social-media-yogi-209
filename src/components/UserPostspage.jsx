import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import ReactionButtons from '../components/ReactionButtons';

const UserPostsPage = () => {
  const { userId } = useParams();
  const { users, posts } = useAppContext();

  const user = users.find((u) => u.id === userId);
  const userPosts = posts.filter((p) => p.userId === userId);

  return (
    <section className="user-posts-page">
      <h2>{user ? `${user.name}'s Posts` : 'User Posts'}</h2>

      {userPosts.length === 0 ? (
        <article className="post">
          <p>No posts yet for this author.</p>
        </article>
      ) : (
        userPosts.map((post) => (
          <article key={post.id} className="post">
            <h3>{post.title}</h3>
            <p>{post.content}</p>
            <ReactionButtons post={post} />
            <Link to={`/posts/${post.id}`} className="button">
              View Post
            </Link>
          </article>
        ))
      )}
    </section>
  );
};

export default UserPostsPage;
