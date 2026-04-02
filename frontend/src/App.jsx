import { useState } from 'react';
import { useMutation } from '@apollo/client/react';
import RegisterForm from './components/RegisterForm';
import LoginForm from './components/LoginForm';
import Profile from './components/Profile';
import ProtectedRoute from './components/ProtectedRoute';
import { LOGOUT } from './graphql/mutations';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('token'));
  const [logoutMessage, setLogoutMessage] = useState('');

  const [logoutUser] = useMutation(LOGOUT, {
    onCompleted: (data) => {
      localStorage.removeItem('token');
      setIsAuthenticated(false);
      setLogoutMessage(data.logout);
    },
    onError: (error) => {
      setLogoutMessage(error.message);
    },
  });

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
    setLogoutMessage('');
  };

  const handleLogout = async () => {
    await logoutUser();
  };

  return (
    <div className="app-container">
      <div className="app-header">
        <span className="hero-badge">COMP308 Assignment 3</span>
        <h1>Authentication System</h1>
        <p>
          A modern authentication interface built with React, GraphQL, Node.js,
          JWT, and MongoDB Atlas.
        </p>
      </div>

      {!isAuthenticated ? (
        <>
          <div className="auth-grid">
            <RegisterForm onAuthSuccess={handleAuthSuccess} />
            <LoginForm onAuthSuccess={handleAuthSuccess} />
          </div>
        </>
      ) : (
        <>
          <div className="section-label">Authenticated Session</div>

          <div className="auth-actions auth-card">
            <div>
              <h2 className="action-title">Status</h2>
              <p className="action-subtext">
                You are currently signed in.
              </p>
            </div>

            <button onClick={handleLogout}>Logout</button>
          </div>

          {logoutMessage && <p className="message success centered-message">{logoutMessage}</p>}
        </>
      )}

      <ProtectedRoute isAuthenticated={isAuthenticated}>
        <div className="section-label">Current User</div>
        <Profile />
      </ProtectedRoute>

      <footer className="footer-text">
        Created by Henry Tin Le for COMP308 SEC.403
      </footer>
    </div>
  );
}

export default App;