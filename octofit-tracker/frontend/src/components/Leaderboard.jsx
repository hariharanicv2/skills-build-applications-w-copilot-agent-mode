import { useEffect, useState } from 'react';
import { buildApiUrl, normalizeApiItems } from '../api.js';

export default function Leaderboard() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadLeaderboard() {
      try {
        const response = await fetch(buildApiUrl('/api/leaderboard/'));
        if (!response.ok) {
          throw new Error('Unable to load leaderboard');
        }

        const payload = await response.json();
        if (isMounted) {
          setTeams(normalizeApiItems(payload));
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Unable to load leaderboard');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    void loadLeaderboard();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h2 className="h4 fw-bold mb-1">Leaderboard</h2>
            <p className="text-muted mb-0">See the teams leading the challenge.</p>
          </div>
          <span className="badge bg-primary rounded-pill">/api/leaderboard/</span>
        </div>

        {loading && <p className="text-muted">Loading leaderboard…</p>}
        {error && <div className="alert alert-danger">{error}</div>}

        {!loading && !error && (
          <div className="list-group">
            {teams.length === 0 ? (
              <div className="list-group-item text-muted">No leaderboard data available.</div>
            ) : (
              teams.map((team, index) => (
                <div key={team.id || team.name} className="list-group-item d-flex justify-content-between align-items-center">
                  <span>
                    <span className="fw-semibold">#{index + 1}</span> {team.name}
                  </span>
                  <span className="badge bg-primary rounded-pill">{team.points} pts</span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
