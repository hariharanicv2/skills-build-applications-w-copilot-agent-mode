import { useEffect, useState } from 'react';
import { buildApiUrl, normalizeApiItems } from '../api.js';

export default function Activities() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadActivities() {
      try {
        const response = await fetch(buildApiUrl('/api/activities/'));
        if (!response.ok) {
          throw new Error('Unable to load activities');
        }

        const payload = await response.json();
        if (isMounted) {
          setActivities(normalizeApiItems(payload));
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Unable to load activities');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    void loadActivities();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h2 className="h4 fw-bold mb-1">Activities</h2>
            <p className="text-muted mb-0">Recent workouts and movement logs.</p>
          </div>
          <span className="badge bg-primary rounded-pill">/api/activities/</span>
        </div>

        {loading && <p className="text-muted">Loading activities…</p>}
        {error && <div className="alert alert-danger">{error}</div>}

        {!loading && !error && (
          <div className="list-group">
            {activities.length === 0 ? (
              <div className="list-group-item text-muted">No activities found.</div>
            ) : (
              activities.map((activity) => (
                <div key={activity.id || activity.type} className="list-group-item d-flex justify-content-between align-items-center">
                  <span>
                    <span className="fw-semibold">{activity.type}</span>
                    <div className="small text-muted">{activity.durationMinutes} min</div>
                  </span>
                  <span className="badge bg-success rounded-pill">{activity.points} pts</span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
