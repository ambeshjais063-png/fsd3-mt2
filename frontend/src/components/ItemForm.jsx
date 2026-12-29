import React, { useState } from 'react';

export const REPORT_TYPES = ['Lost', 'Found'];
export const ITEM_CATEGORIES = [
  'Electronics',
  'ID Card',
  'Books',
  'Bags',
  'Accessories',
  'Other',
];

const getTodayInputValue = () => {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offsetMs).toISOString().split('T')[0];
};

const getInitialState = (initialData) => ({
  itemName: initialData?.itemName || '',
  description: initialData?.description || '',
  reportType: initialData?.reportType || 'Lost',
  category: initialData?.category || 'Electronics',
  location: initialData?.location || '',
  reportDate: initialData?.reportDate
    ? new Date(initialData.reportDate).toISOString().split('T')[0]
    : getTodayInputValue(),
  studentName: initialData?.studentName || '',
  rollNumber: initialData?.rollNumber || '',
  contactEmail: initialData?.contactEmail || '',
});

function ItemForm({
  onSubmit,
  isSubmitting = false,
  initialData = null,
  submitLabel = 'Submit Report',
}) {
  const [formData, setFormData] = useState(() => getInitialState(initialData));
  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};

    if (!formData.itemName.trim()) {
      nextErrors.itemName = 'Item name is required.';
    }
    if (!formData.description.trim()) {
      nextErrors.description = 'Please provide a brief description.';
    }
    if (!REPORT_TYPES.includes(formData.reportType)) {
      nextErrors.reportType = 'Select either Lost or Found.';
    }
    if (!ITEM_CATEGORIES.includes(formData.category)) {
      nextErrors.category = 'Select a valid item category.';
    }
    if (!formData.location.trim()) {
      nextErrors.location = 'Location is required.';
    }
    if (!formData.reportDate) {
      nextErrors.reportDate = 'Report date is required.';
    }
    if (!formData.studentName.trim()) {
      nextErrors.studentName = 'Student name is required.';
    }
    if (!formData.rollNumber.trim()) {
      nextErrors.rollNumber = 'Roll number is required.';
    }
    if (!formData.contactEmail.trim()) {
      nextErrors.contactEmail = 'Contact email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contactEmail.trim())) {
      nextErrors.contactEmail = 'Enter a valid email address.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    const payload = {
      itemName: formData.itemName.trim(),
      description: formData.description.trim(),
      reportType: formData.reportType,
      category: formData.category,
      location: formData.location.trim(),
      reportDate: formData.reportDate,
      studentName: formData.studentName.trim(),
      rollNumber: formData.rollNumber.trim(),
      contactEmail: formData.contactEmail.trim().toLowerCase(),
    };

    const succeeded = await onSubmit(payload);
    if (succeeded && !initialData) {
      setFormData(getInitialState(null));
      setErrors({});
    }
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit} noValidate>
      <div className="form-section">
        <h2 className="form-section-title">Item Information</h2>
        <div className="type-toggle-group" role="radiogroup" aria-label="Report type">
          {REPORT_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              className={`type-toggle ${
                formData.reportType === type
                  ? `active type-${type.toLowerCase()}`
                  : ''
              }`}
              onClick={() =>
                setFormData((prev) => ({ ...prev, reportType: type }))
              }
            >
              {type === 'Lost' ? 'I Lost an Item' : 'I Found an Item'}
            </button>
          ))}
        </div>
        {errors.reportType && <p className="field-error">{errors.reportType}</p>}

        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="itemName">
              Item Name <span className="required">*</span>
            </label>
            <input
              id="itemName"
              name="itemName"
              type="text"
              placeholder="e.g., Black Dell Laptop Charger"
              value={formData.itemName}
              onChange={handleChange}
              className={errors.itemName ? 'input-error' : ''}
            />
            {errors.itemName && <p className="field-error">{errors.itemName}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="category">
              Category <span className="required">*</span>
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={errors.category ? 'input-error' : ''}
            >
              {ITEM_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            {errors.category && <p className="field-error">{errors.category}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="location">
              Location <span className="required">*</span>
            </label>
            <input
              id="location"
              name="location"
              type="text"
              placeholder="e.g., Central Library, 2nd Floor"
              value={formData.location}
              onChange={handleChange}
              className={errors.location ? 'input-error' : ''}
            />
            {errors.location && <p className="field-error">{errors.location}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="reportDate">
              Date <span className="required">*</span>
            </label>
            <input
              id="reportDate"
              name="reportDate"
              type="date"
              value={formData.reportDate}
              onChange={handleChange}
              className={errors.reportDate ? 'input-error' : ''}
            />
            {errors.reportDate && (
              <p className="field-error">{errors.reportDate}</p>
            )}
          </div>

          <div className="form-group form-group-full">
            <label htmlFor="description">
              Description <span className="required">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              rows="4"
              placeholder="Include distinguishing marks, color, brand, or where it can be collected."
              value={formData.description}
              onChange={handleChange}
              className={errors.description ? 'input-error' : ''}
            />
            {errors.description && (
              <p className="field-error">{errors.description}</p>
            )}
          </div>
        </div>
      </div>

      <div className="form-section">
        <h2 className="form-section-title">Reporter Details</h2>
        <div className="form-grid form-grid-3">
          <div className="form-group">
            <label htmlFor="studentName">
              Student Name <span className="required">*</span>
            </label>
            <input
              id="studentName"
              name="studentName"
              type="text"
              placeholder="Full name"
              value={formData.studentName}
              onChange={handleChange}
              className={errors.studentName ? 'input-error' : ''}
            />
            {errors.studentName && (
              <p className="field-error">{errors.studentName}</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="rollNumber">
              Roll Number <span className="required">*</span>
            </label>
            <input
              id="rollNumber"
              name="rollNumber"
              type="text"
              placeholder="e.g., 23CSE101"
              value={formData.rollNumber}
              onChange={handleChange}
              className={errors.rollNumber ? 'input-error' : ''}
            />
            {errors.rollNumber && (
              <p className="field-error">{errors.rollNumber}</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="contactEmail">
              Contact Email <span className="required">*</span>
            </label>
            <input
              id="contactEmail"
              name="contactEmail"
              type="email"
              placeholder="student@campus.edu"
              value={formData.contactEmail}
              onChange={handleChange}
              className={errors.contactEmail ? 'input-error' : ''}
            />
            {errors.contactEmail && (
              <p className="field-error">{errors.contactEmail}</p>
            )}
          </div>
        </div>
      </div>

      <div className="form-actions">
        <p className="form-hint">
          {initialData
            ? 'Update the details and save your changes.'
            : 'Every new report starts with status Open.'}
        </p>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}

export default ItemForm;
