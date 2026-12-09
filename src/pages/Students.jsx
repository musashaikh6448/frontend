import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Loader from '../components/Loader';
import StudentTable from '../components/StudentTable';
import { getErrorMessage } from '../services/api';
import studentService, { getStudentId } from '../services/studentService';

/**
 * Student listing page with table view and delete confirmation dialog.
 */
function Students() {
  const location = useLocation();

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState(
    location.state?.successMessage || ''
  );
  const [studentToDelete, setStudentToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchStudents = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await studentService.getStudents();
      setStudents(data);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load students.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleConfirmDelete = async () => {
    if (!studentToDelete) return;

    const id = getStudentId(studentToDelete);
    const name = studentToDelete.fullName || studentToDelete.name || 'this student';

    setDeleting(true);
    setError('');

    try {
      await studentService.deleteStudent(id);
      setStudentToDelete(null);
      setSuccessMessage(`Student "${name}" deleted successfully.`);
      await fetchStudents();
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to delete student.'));
      setStudentToDelete(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Students</h1>
          <p className="page-subtitle">View, edit, or manage all registered students.</p>
        </div>
        <Link to="/students/add" className="btn btn-primary">
          + Add Student
        </Link>
      </div>

      {successMessage && <div className="alert alert-success">{successMessage}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      <div className="content-card">
        {loading ? (
          <Loader text="Loading students..." />
        ) : (
          <StudentTable students={students} onDeleteClick={setStudentToDelete} />
        )}
      </div>

      {studentToDelete && (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="delete-title">
          <div className="modal-card">
            <h2 id="delete-title" className="modal-title">
              Confirm Delete
            </h2>
            <p className="modal-message">
              Are you sure you want to delete{' '}
              <strong>{studentToDelete.fullName || studentToDelete.name}</strong>? This action
              cannot be undone.
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setStudentToDelete(null)}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleConfirmDelete}
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Students;
