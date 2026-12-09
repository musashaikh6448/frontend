import { Link } from 'react-router-dom';
import { getStudentId } from '../services/studentService';

/**
 * Displays the student list in a responsive table with View, Edit, and Delete actions.
 */
function StudentTable({ students, onDeleteClick }) {
  if (!students || students.length === 0) {
    return (
      <div className="empty-state">
        <p>No students found.</p>
        <Link to="/students/add" className="btn btn-primary">
          Add First Student
        </Link>
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="student-table">
        <thead>
          <tr>
            <th>Sr. No.</th>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => {
            const id = getStudentId(student);
            const name = student.fullName || student.name || '-';
            const mobile = student.mobile || student.phone || '-';

            return (
              <tr key={id || index}>
                <td>{index + 1}</td>
                <td className="td-name">{name}</td>
                <td>{student.email || '-'}</td>
                <td>{mobile}</td>
                <td>{student.course || '-'}</td>
                <td>
                  <div className="table-actions">
                    <Link to={`/students/${id}`} className="btn btn-sm btn-info">
                      View
                    </Link>
                    <Link to={`/students/edit/${id}`} className="btn btn-sm btn-secondary">
                      Edit
                    </Link>
                    <button
                      type="button"
                      className="btn btn-sm btn-danger"
                      onClick={() => onDeleteClick(student)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
