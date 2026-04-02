import { useState } from 'react';
import { useMutation } from '@apollo/client/react';
import { LOGIN } from '../graphql/mutations';

function LoginForm({ onAuthSuccess }) {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  const [loginUser, { loading }] = useMutation(LOGIN, {
    onCompleted: (data) => {
      localStorage.setItem('token', data.login.token);
      setMessage('Login successful.');
      setMessageType('success');
      setFormData({ email: '', password: '' });

      if (onAuthSuccess) {
        onAuthSuccess();
      }
    },
    onError: (error) => {
      setMessage(error.message);
      setMessageType('error');
    },
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');
    setMessageType('');

    await loginUser({
      variables: {
        email: formData.email,
        password: formData.password,
      },
    });
  };

  return (
    <div className="auth-card">
      <h2>Welcome Back</h2>

      <form onSubmit={handleSubmit} className="auth-form">
        <label>
          Email
          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? 'Signing In...' : 'Login'}
        </button>
      </form>

      {message && <p className={`message ${messageType}`}>{message}</p>}
    </div>
  );
}

export default LoginForm;