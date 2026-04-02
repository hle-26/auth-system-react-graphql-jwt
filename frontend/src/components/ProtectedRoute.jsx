function ProtectedRoute({ isAuthenticated, children }) {
  if (!isAuthenticated) {
    return (
      <div className="auth-card protected-card">
        <h2>Protected Access</h2>
        <p className="protected-note">
          You must log in to view this section.
        </p>
      </div>
    );
  }

  return children;
}

export default ProtectedRoute;