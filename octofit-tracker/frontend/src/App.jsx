import { NavLink, Route, Routes } from 'react-router-dom';
import './App.css';
import Activities from './components/Activities.jsx';
import Leaderboard from './components/Leaderboard.jsx';
import Teams from './components/Teams.jsx';
import Users from './components/Users.jsx';
import Workouts from './components/Workouts.jsx';

const highlights = [
  { title: 'Quick logging', text: 'Students can capture workouts in seconds.' },
  { title: 'Friendly competition', text: 'Teams earn points and climb the leaderboard.' },
  { title: 'Teacher insight', text: 'Coaches can monitor progress from anywhere.' },
];

function HomePage() {
  return (
    <div className="row g-4 align-items-stretch">
      <div className="col-lg-8">
        <div className="card shadow-sm border-0 h-100">
          <div className="card-body p-4">
            <p className="text-primary fw-semibold mb-2">OctoFit Tracker</p>
            <h1 className="display-6 fw-bold mb-3">Make fitness fun for every student.</h1>
            <p className="lead text-muted mb-4">
              A modern app for logging activity, competing with teammates, and keeping healthy habits visible.
            </p>
            <div className="d-flex flex-wrap gap-2">
              <NavLink to="/leaderboard" className="btn btn-primary btn-lg">
                See the leaderboard
              </NavLink>
              <NavLink to="/activities" className="btn btn-outline-primary btn-lg">
                Review activities
              </NavLink>
            </div>
          </div>
        </div>
      </div>
      <div className="col-lg-4">
        <div className="card shadow-sm border-0 h-100">
          <div className="card-body p-4">
            <h2 className="h5 fw-bold mb-3">What’s included</h2>
            <ul className="list-group list-group-flush">
              {highlights.map((item) => (
                <li key={item.title} className="list-group-item px-0">
                  <strong>{item.title}</strong>
                  <div className="text-muted small">{item.text}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="min-vh-100 bg-light">
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
        <div className="container">
          <span className="navbar-brand fw-bold">OctoFit Tracker</span>
          <div className="navbar-nav ms-auto">
            <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} end>
              Home
            </NavLink>
            <NavLink to="/leaderboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Leaderboard
            </NavLink>
            <NavLink to="/activities" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Activities
            </NavLink>
            <NavLink to="/teams" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Teams
            </NavLink>
            <NavLink to="/users" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Users
            </NavLink>
            <NavLink to="/workouts" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Workouts
            </NavLink>
          </div>
        </div>
      </nav>
      <main className="container py-5">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/users" element={<Users />} />
          <Route path="/workouts" element={<Workouts />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
