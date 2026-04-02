import { useState } from 'react';
import { useMutation } from '@apollo/client/react';
import { REGISTER } from '../graphql/mutations';

function RegisterForm({ onAuthSuccess }) {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });

  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  const [registerUser, { loading }] = useMutation(REGISTER, {
    onCompleted: (data) => {
      localStorage.setItem('token', data.register.token);
      setMessage('Registration successful.');
      setMessageType('success');
      setFormData({ username: '', email: '', password: '' });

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

    await registerUser({
      variables: {
        username: formData.username,
        email: formData.email,
        password: formData.password,
      },
    });
  };

  return (
    <div className="auth-card">
      <h2>Create Account</h2>

      <form onSubmit={handleSubmit} className="auth-form">
        <label>
          Username
          <input
            type="text"
            name="username"
            placeholder="Enter username"
            value={formData.username}
            onChange={handleChange}
            required
          />
        </label>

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
          {loading ? 'Creating Account...' : 'Register'}
        </button>
      </form>

      {message && <p className={`message ${messageType}`}>{message}</p>}
    </div>
  );
}

export default RegisterForm;