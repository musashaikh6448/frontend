import api from './api';

/**
 * Normalizes list responses (direct array or wrapped in { students / data }).
 */
function extractStudentList(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.students)) return payload.students;
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
}

/**
 * Normalizes single student responses (direct object or wrapped in { student / data }).
 */
function extractStudent(payload) {
  if (payload?.student) return payload.student;
  if (payload?.data && !Array.isArray(payload.data)) return payload.data;
  return payload;
}

export function getStudentId(student) {
  return student?._id || student?.id || '';
}

export function formatDateForInput(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString().split('T')[0];
}

export function formatDisplayDate(value) {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export async function getStudents() {
  const response = await api.get('/students');
  return extractStudentList(response.data);
}

export async function getStudentById(id) {
  const response = await api.get(`/students/${id}`);
  return extractStudent(response.data);
}

export async function createStudent(studentData) {
  const response = await api.post('/students', studentData);
  return extractStudent(response.data);
}

export async function updateStudent(id, studentData) {
  const response = await api.put(`/students/${id}`, studentData);
  return extractStudent(response.data);
}

export async function deleteStudent(id) {
  const response = await api.delete(`/students/${id}`);
  return response.data;
}

const studentService = {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
};

export default studentService;
