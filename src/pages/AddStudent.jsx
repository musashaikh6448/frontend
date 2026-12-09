import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StudentForm from '../components/StudentForm';
import { getErrorMessage } from '../services/api';
import studentService from '../services/studentService';

/**
 * Page for adding a new student record.
 */
function AddStudent() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleCreate = async (studentData) => {
    setSubmitting(true);
    setError('');

    try {
      await studentService.createStudent(studentData);
      navigate('/students', {
        replace: true,
        state: { successMessage: 'Student added successfully!' },
      });
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to add student.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Add Student</h1>
          <p className="page-subtitle">Fill in the details below to enroll a new student.</p>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="content-card">
        <StudentForm
          onSubmit={handleCreate}
          submitting={submitting}
          submitLabel="Add Student"
        />
      </div>
    </div>
  );
}

export default AddStudent;
