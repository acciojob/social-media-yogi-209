export const initialUsers = [
  { id: '1', name: 'Aarav Sharma' },
  { id: '2', name: 'Diya Nair' },
  { id: '3', name: 'Rohan Verma' },
];

export const initialPosts = [
  {
    id: '1',
    title: 'Welcome to GenZ Feed',
    content: 'Share thoughts, react to posts, and edit anytime.',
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

export const sampleNotifications = [
  { id: 'n1', text: 'Aarav Sharma liked a post' },
  { id: 'n2', text: 'Diya Nair published a new update' },
  { id: 'n3', text: 'Rohan Verma edited a post' },
];
