import React from 'react';
import { useAppContext } from '../context/AppContext';

const REACTION_CONFIG = [
  { key: 'thumbsUp', label: '👍' },
  { key: 'hooray', label: '🎉' },
  { key: 'heart', label: '❤️' },
  { key: 'rocket', label: '🚀' },
  { key: 'eyes', label: '👀' },
];

const ReactionButtons = ({ post }) => {
  const { addReaction } = useAppContext();

  return (
    <div className="reaction-buttons">
      {REACTION_CONFIG.map(({ key, label }) => {
        const count = key === 'eyes' ? 0 : post.reactions[key] || 0;
        return (
          <button
            key={key}
            type="button"
            className="reaction-button"
            onClick={() => addReaction(post.id, key)}
          >
            {label} {count}
          </button>
        );
      })}
    </div>
  );
};

export default ReactionButtons;
