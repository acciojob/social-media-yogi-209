import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const UsersPage = () => {
  const { users } = useAppContext();

  return (
    <section className="users-page">
      <h2>Users</h2>
      <ul className="users-list">
        {users.slice(0, 3).map((user) => (
          <li key={user.id}>
            <Link to={`/users/${user.id}`}>{user.name}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default UsersPage;
