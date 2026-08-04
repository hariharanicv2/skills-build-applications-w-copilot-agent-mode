import { useEffect, useState } from 'react';
import { buildApiUrl, normalizeApiItems } from '../api.js';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadUsers() {
      try {
        const response = await fetch(buildApiUrl('/api/users/'));
        if (!response.ok) {
          throw new Error('Unable to load users');
        }

        const payload = await response.json();
        if (isMounted) {
          setUsers(normalizeApiItems(payload));
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Unable to load users');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    void loadUsers();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h2 className="h4 fw-bold mb-1">Users</h2>
            <p className="text-muted mb-0">Track student profiles and roles.</p>
          </div>
          <span className="badge bg-primary rounded-pill">/api/users/</span>
        </div>

        {loading && <p className="text-muted">Loading users…</p>}
        {error && <div className="alert alert-danger">{error}</div>}

        {!loading && !error && (
          <div className="list-group">
            {users.length === 0 ? (
              <div className="list-group-item text-muted">No users found.</div>
            ) : (
              users.map((user) => (
                <div key={user.id || user.name} className="list-group-item d-flex justify-content-between align-items-center">
                  <span>
                    <span className="fw-semibold">{user.name}</span>
                    <div className="small text-muted">{user.role}</div>
                  </span>
                  <span className="badge bg-secondary rounded-pill">{user.role}</span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
