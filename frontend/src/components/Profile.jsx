import { useQuery } from '@apollo/client/react';
import { CURRENT_USER } from '../graphql/queries';

function Profile() {
  const { data, loading, error } = useQuery(CURRENT_USER);

  if (loading) {
    return (
      <div className="auth-card profile-card">
        <h2>User Profile</h2>
        <p className="protected-note">Loading profile...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="auth-card profile-card">
        <h2>User Profile</h2>
        <p className="message error">{error.message}</p>
      </div>
    );
  }

  if (!data?.currentUser) {
    return (
      <div className="auth-card profile-card">
        <h2>User Profile</h2>
        <p className="protected-note">No user is currently logged in.</p>
      </div>
    );
  }

  return (
    <div className="auth-card profile-card">
      <h2>User Profile</h2>

      <div className="profile-details">
        <div className="profile-item">
          <span>Username</span>
          <strong>{data.currentUser.username}</strong>
        </div>

        <div className="profile-item">
          <span>Email</span>
          <strong>{data.currentUser.email}</strong>
        </div>

        <div className="profile-item">
          <span>User ID</span>
          <strong>{data.currentUser.id}</strong>
        </div>
      </div>
    </div>
  );
}

export default Profile;