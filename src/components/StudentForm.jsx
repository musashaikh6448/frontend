import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { formatDateForInput } from '../services/studentService';

const EMPTY_FORM = {
  fullName: '',
  email: '',
  mobile: '',
  gender: '',
  dateOfBirth: '',
  course: '',
  address: '',
  city: '',
  joiningDate: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_REGEX = /^[0-9]{10,15}$/;

function mapInitialValues(data) {
  if (!data) return EMPTY_FORM;
  return {
    fullName: data.fullName || data.name || '',
    email: data.email || '',
    mobile: data.mobile || data.phone || '',
    gender: data.gender || '',
    dateOfBirth: formatDateForInput(data.dateOfBirth || data.dob),
    course: data.course || '',
    address: data.address || '',
    city: data.city || '',
    joiningDate: formatDateForInput(data.joiningDate),
  };
}

/**
 * Reusable form for adding and updating student records with client-side validation.
 */
function StudentForm({
  initialData = null,
  onSubmit,
  submitting = false,
  submitLabel = 'Save Student',
}) {
  const [formData, setFormData] = useState(() => mapInitialValues(initialData));
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setFormData(mapInitialValues(initialData));
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Full name is required.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!formData.mobile.trim()) {
      nextErrors.mobile = 'Mobile number is required.';
    } else if (!MOBILE_REGEX.test(formData.mobile.trim())) {
      nextErrors.mobile = 'Enter a valid 10 to 15 digit mobile number.';
    }
    if (!formData.gender) {
      nextErrors.gender = 'Please select a gender.';
    }
    if (!formData.dateOfBirth) {
      nextErrors.dateOfBirth = 'Date of birth is required.';
    }
    if (!formData.course.trim()) {
      nextErrors.course = 'Course is required.';
    }
    if (!formData.address.trim()) {
      nextErrors.address = 'Address is required.';
    }
    if (!formData.city.trim()) {
      nextErrors.city = 'City is required.';
    }
    if (!formData.joiningDate) {
      nextErrors.joiningDate = 'Joining date is required.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      mobile: formData.mobile.trim(),
      gender: formData.gender,
      dateOfBirth: formData.dateOfBirth,
      course: formData.course.trim(),
      address: formData.address.trim(),
      city: formData.city.trim(),
      joiningDate: formData.joiningDate,
    });
  };

  return (
    <form className="student-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="fullName">Full Name *</label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter full name"
            className={errors.fullName ? 'input-error' : ''}
          />
          {errors.fullName && <span className="field-error">{errors.fullName}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email *</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="student@example.com"
            className={errors.email ? 'input-error' : ''}
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="mobile">Mobile *</label>
          <input
            id="mobile"
            name="mobile"
            type="tel"
            value={formData.mobile}
            onChange={handleChange}
            placeholder="10-digit mobile number"
            className={errors.mobile ? 'input-error' : ''}
          />
          {errors.mobile && <span className="field-error">{errors.mobile}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="gender">Gender *</label>
          <select
            id="gender"
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className={errors.gender ? 'input-error' : ''}
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          {errors.gender && <span className="field-error">{errors.gender}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="dateOfBirth">Date of Birth *</label>
          <input
            id="dateOfBirth"
            name="dateOfBirth"
            type="date"
            value={formData.dateOfBirth}
            onChange={handleChange}
            className={errors.dateOfBirth ? 'input-error' : ''}
          />
          {errors.dateOfBirth && <span className="field-error">{errors.dateOfBirth}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="course">Course *</label>
          <input
            id="course"
            name="course"
            type="text"
            value={formData.course}
            onChange={handleChange}
            placeholder="e.g., B.Tech Computer Science"
            className={errors.course ? 'input-error' : ''}
          />
          {errors.course && <span className="field-error">{errors.course}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="city">City *</label>
          <input
            id="city"
            name="city"
            type="text"
            value={formData.city}
            onChange={handleChange}
            placeholder="Enter city"
            className={errors.city ? 'input-error' : ''}
          />
          {errors.city && <span className="field-error">{errors.city}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="joiningDate">Joining Date *</label>
          <input
            id="joiningDate"
            name="joiningDate"
            type="date"
            value={formData.joiningDate}
            onChange={handleChange}
            className={errors.joiningDate ? 'input-error' : ''}
          />
          {errors.joiningDate && <span className="field-error">{errors.joiningDate}</span>}
        </div>

        <div className="form-group form-group-full">
          <label htmlFor="address">Address *</label>
          <textarea
            id="address"
            name="address"
            rows="3"
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter residential address"
            className={errors.address ? 'input-error' : ''}
          />
          {errors.address && <span className="field-error">{errors.address}</span>}
        </div>
      </div>

      <div className="form-actions">
        <Link to="/students" className="btn btn-outline">
          Cancel
        </Link>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}

export default StudentForm;
