import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from './UserContext';

export default function UserForm({ onSubmit }) {
  const [inputName, setInputName] = useState('');
  const { setName } = useContext(UserContext);
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    setName(inputName);  // Set the name in context
    if (onSubmit) {
      onSubmit(inputName);  // Call the onSubmit prop if provided
    }
    navigate('/quiz');  // Navigate to quiz page
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Enter your name:
        <input
          type="text"
          value={inputName}
          onChange={(e) => setInputName(e.target.value)}
          required
        />
      </label>
      <button type="submit">Start Quiz</button>
    </form>
  );
}