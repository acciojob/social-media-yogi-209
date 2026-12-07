import React, { createContext, useContext, useState } from 'react';

const initialUsers = [
  { id: '1', name: 'Aarav Sharma' },
  { id: '2', name: 'Diya Nair' },
  { id: '3', name: 'Rohan Verma' },
];

const initialPosts = [
  {
    id: '1',
    title: 'First GenZ Post',
    content: 'Initial post in the feed.',
    userId: '1',
    reactions: {
      thumbsUp: 0,
      hooray: 0,
      heart: 0,
      rocket: 0,
      eyes: 0,
    },
  },
];

const sampleNotifications = [
  { id: 'n1', text: 'Aarav Sharma liked your post' },
  { id: 'n2', text: 'Diya Nair commented on a post' },
  { id: 'n3', text: 'Rohan Verma shared a new post' },
];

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
      userId: userId || (users[0] && users[0].id) || '1',
      reactions: {
        thumbsUp: 0,
        hooray: 0,
        heart: 0,
        rocket: 0,
        eyes: 0,
      },
    };
    setPosts((prevPosts) => [newPost, ...prevPosts]);
  };

  const updatePost = (postId, { title, content }) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        String(post.id) === String(postId) ? { ...post, title, content } : post
      )
    );
  };

  const addReaction = (postId, reactionKey) => {
    if (reactionKey === 'eyes') return;

    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (String(post.id) !== String(postId)) return post;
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
