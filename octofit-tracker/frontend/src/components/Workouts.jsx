import { useEffect, useState } from 'react';
import { buildApiUrl, normalizeApiItems } from '../api.js';

export default function Workouts() {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadWorkouts() {
      try {
        const response = await fetch(buildApiUrl('/api/workouts/'));
        if (!response.ok) {
          throw new Error('Unable to load workouts');
        }

        const payload = await response.json();
        if (isMounted) {
          setWorkouts(normalizeApiItems(payload));
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Unable to load workouts');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    void loadWorkouts();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h2 className="h4 fw-bold mb-1">Workouts</h2>
            <p className="text-muted mb-0">Suggested sessions and planning ideas.</p>
          </div>
          <span className="badge bg-primary rounded-pill">/api/workouts/</span>
        </div>

        {loading && <p className="text-muted">Loading workouts…</p>}
        {error && <div className="alert alert-danger">{error}</div>}

        {!loading && !error && (
          <div className="list-group">
            {workouts.length === 0 ? (
              <div className="list-group-item text-muted">No workouts found.</div>
            ) : (
              workouts.map((workout) => (
                <div key={workout.id || workout.title} className="list-group-item d-flex justify-content-between align-items-center">
                  <span>
                    <span className="fw-semibold">{workout.title}</span>
                    <div className="small text-muted">{workout.intensity}</div>
                  </span>
                  <span className="badge bg-warning rounded-pill">{workout.intensity}</span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
