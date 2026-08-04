import { useEffect, useState } from 'react';
import { buildApiUrl, normalizeApiItems } from '../api.js';

export default function Teams() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadTeams() {
      try {
        const response = await fetch(buildApiUrl('/api/teams/'));
        if (!response.ok) {
          throw new Error('Unable to load teams');
        }

        const payload = await response.json();
        if (isMounted) {
          setTeams(normalizeApiItems(payload));
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Unable to load teams');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    void loadTeams();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h2 className="h4 fw-bold mb-1">Teams</h2>
            <p className="text-muted mb-0">View the squads competing in the tracker.</p>
          </div>
          <span className="badge bg-primary rounded-pill">/api/teams/</span>
        </div>

        {loading && <p className="text-muted">Loading teams…</p>}
        {error && <div className="alert alert-danger">{error}</div>}

        {!loading && !error && (
          <div className="list-group">
            {teams.length === 0 ? (
              <div className="list-group-item text-muted">No teams found.</div>
            ) : (
              teams.map((team) => (
                <div key={team.id || team.name} className="list-group-item d-flex justify-content-between align-items-center">
                  <span>
                    <span className="fw-semibold">{team.name}</span>
                    <div className="small text-muted">{team.points} points</div>
                  </span>
                  <span className="badge bg-info rounded-pill">{team.points} pts</span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
