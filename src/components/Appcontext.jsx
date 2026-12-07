import React, { createContext, useContext, useState } from 'react';
import {
  initialUsers,
  initialPosts,
  sampleNotifications,
} from '../data/mockData';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [users] = useState(initialUsers);
  const [posts, setPosts] = useState(initialPosts);
  const [notifications, setNotifications] = useState([]);

  const addPost = ({ title, content, userId }) => {
    const newPost = {
      id: String(Date.now()),
      title,
      content,
      userId: userId || users[0].id,
      reactions: {
        thumbsUp: 0,
        hooray: 0,
        heart: 0,
        rocket: 0,
        eyes: 0,
      },
    };
    setPosts((prev) => [newPost, ...prev]);
  };

  const updatePost = (postId, { title, content }) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId ? { ...post, title, content } : post
      )
    );
  };

  // Fifth reaction ("eyes") intentionally stays at 0 per spec
  const addReaction = (postId, reactionKey) => {
    if (reactionKey === 'eyes') return;

    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        return {
          ...post,
          reactions: {
            ...post.reactions,
            [reactionKey]: (post.reactions[reactionKey] || 0) + 1,
          },
        };
      })
    );
  };

  const refreshNotifications = () => {
    setNotifications(
      sampleNotifications.map((item, idx) => ({
        ...item,
        id: `${item.id}-${idx}-${Date.now()}`,
      }))
    );
  };

  return (
    <AppContext.Provider
      value={{
        users,
        posts,
        notifications,
        addPost,
        updatePost,
        addReaction,
        refreshNotifications,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
