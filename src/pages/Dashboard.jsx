import { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Loader from '../components/Loader';
import { AuthContext } from '../context/AuthContext';
import { getErrorMessage } from '../services/api';
import studentService from '../services/studentService';

/**
 * Main dashboard displaying user welcome banner, student count, and quick actions.
 */
function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [totalStudents, setTotalStudents] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const userName = user?.fullName || user?.name || 'User';

  useEffect(() => {
    let isMounted = true;

    async function fetchCount() {
      try {
        const students = await studentService.getStudents();
        if (isMounted) {
          setTotalStudents(students.length);
        }
      } catch (err) {
        if (isMounted) {
          setError(getErrorMessage(err, 'Failed to load student count.'));
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchCount();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="page-container">
      <div className="welcome-card">
        <div>
          <h1 className="page-title">Welcome, {userName}!</h1>
          <p className="page-subtitle">
            Manage your students, track enrollments, and update records from one place.
          </p>
        </div>
        <button type="button" className="btn btn-outline" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <Loader text="Loading dashboard summary..." />
      ) : (
        <div className="dashboard-grid">
          <div className="stat-card">
            <span className="stat-label">Total Students</span>
            <strong className="stat-value">{totalStudents}</strong>
            <p className="stat-caption">Registered students in the system</p>
          </div>

          <div className="actions-card">
            <h2 className="card-heading">Quick Actions</h2>
            <p className="card-description">
              Jump directly to adding a new student or viewing the full student directory.
            </p>
            <div className="quick-actions-group">
              <Link to="/students/add" className="btn btn-primary">
                Add Student
              </Link>
              <Link to="/students" className="btn btn-secondary">
                View Students
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
