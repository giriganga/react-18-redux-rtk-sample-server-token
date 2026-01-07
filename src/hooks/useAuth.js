import { useState } from 'react';

export const useAuth = () => {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [role, setRole] = useState(localStorage.getItem('role') || 'guest');

  // Login function: calls backend via Vite proxy (/api/login)
  const login = async (username, password) => {
    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        throw new Error('Login failed');
      }

      const data = await response.json();
      // Expecting { token: '...', role: '...' }
      localStorage.setItem('token', data.token);
      localStorage.setItem('role', data.role);

      setToken(data.token);
      setRole(data.role);
    } catch (err) {
      console.error('Auth error:', err);
    }
  };

  // Logout function: clears localStorage and resets state
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    setToken(null);
    setRole('guest');
  };

  return { token, role, login, logout };
};
