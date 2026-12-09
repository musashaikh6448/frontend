import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Loader from '../components/Loader';
import StudentForm from '../components/StudentForm';
import { getErrorMessage } from '../services/api';
import studentService from '../services/studentService';

/**
 * Page for updating an existing student's details.
 */
function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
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
          setError(getErrorMessage(err, 'Failed to load student details.'));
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

  const handleUpdate = async (studentData) => {
    setSubmitting(true);
    setError('');

    try {
      await studentService.updateStudent(id, studentData);
      navigate('/students', {
        replace: true,
        state: { successMessage: 'Student updated successfully!' },
      });
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to update student.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Edit Student</h1>
          <p className="page-subtitle">Update student information below.</p>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="content-card">
        {loading ? (
          <Loader text="Loading student details..." />
        ) : student ? (
          <StudentForm
            initialData={student}
            onSubmit={handleUpdate}
            submitting={submitting}
            submitLabel="Update Student"
          />
        ) : null}
      </div>
    </div>
  );
}

export default EditStudent;
