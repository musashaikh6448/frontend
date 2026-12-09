import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Loader from '../components/Loader';
import { getErrorMessage } from '../services/api';
import studentService, {
  formatDisplayDate,
  getStudentId,
} from '../services/studentService';

/**
 * Displays complete details of a single selected student.
 */
function ViewStudent() {
  const { id } = useParams();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function fetchStudent() {
      try {
        const data = await studentService.getStudentById(id);
        if (isMounted) {
          setStudent(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(getErrorMessage(err, 'Failed to fetch student details.'));
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchStudent();
    return () => {
      isMounted = false;
    };
  }, [id]);

  const studentId = getStudentId(student) || id;

  const detailFields = student
    ? [
        { label: 'Full Name', value: student.fullName || student.name || '-' },
        { label: 'Email', value: student.email || '-' },
        { label: 'Mobile', value: student.mobile || student.phone || '-' },
        { label: 'Gender', value: student.gender || '-' },
        {
          label: 'Date of Birth',
          value: formatDisplayDate(student.dateOfBirth || student.dob),
        },
        { label: 'Course', value: student.course || '-' },
        { label: 'City', value: student.city || '-' },
        { label: 'Joining Date', value: formatDisplayDate(student.joiningDate) },
        { label: 'Address', value: student.address || '-', fullWidth: true },
      ]
    : [];

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Student Details</h1>
          <p className="page-subtitle">Complete profile information for the selected student.</p>
        </div>
        <div className="header-actions">
          <Link to="/students" className="btn btn-outline">
            Back to Students
          </Link>
          {student && (
            <Link to={`/students/edit/${studentId}`} className="btn btn-primary">
              Edit Student
            </Link>
          )}
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="content-card">
        {loading ? (
          <Loader text="Loading student profile..." />
        ) : student ? (
          <div className="details-grid">
            {detailFields.map((field) => (
              <div
                key={field.label}
                className={`detail-item ${field.fullWidth ? 'detail-item-full' : ''}`}
              >
                <span className="detail-label">{field.label}</span>
                <span className="detail-value">{field.value}</span>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default ViewStudent;
