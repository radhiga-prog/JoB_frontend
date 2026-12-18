
import { useState } from 'react';

export default function EditJob() {
  const [job, setJob] = useState({
    title: '',
    location: '',
    employment_type: 'Full-time',
    salary_range: '',
    description: '',
    requirements: '',
  });

  function handleChange(e) {
    setJob({
      ...job,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert('Job updated successfully!');
  }

  return (
    <div className="container jc-edit-page py-5">
      <div className="jc-edit-header">
        <span className="jc-edit-eyebrow">COMPANY PORTAL</span>
        <h2>Edit Job</h2>
        <p>Update your job posting information.</p>
      </div>

      <div className="jc-edit-card">
        <div className="jc-edit-card-header">
          <div>
            <h4>Job Details</h4>
            <p>Modify the information below.</p>
          </div>
          <div className="jc-edit-icon">✎</div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="row g-4">
            {Object.keys(job).map((field) => (
              <div
                className={
                  field === 'description' || field === 'requirements'
                    ? 'col-12'
                    : 'col-md-6'
                }
                key={field}
              >
                <label className="jc-edit-label">
                  {field.replace('_', ' ').replace(/\b\w/g, char =>
                    char.toUpperCase()
                  )}
                  {['title', 'location', 'description'].includes(field) && ' *'}
                </label>

                {field === 'description' || field === 'requirements' ? (
                  <textarea
                    className="form-control jc-edit-input jc-edit-textarea"
                    name={field}
                    value={job[field]}
                    onChange={handleChange}
                    rows="5"
                    required={field === 'description'}
                    placeholder={`Enter ${field}...`}
                  />
                ) : field === 'employment_type' ? (
                  <select
                    className="form-select jc-edit-input"
                    name={field}
                    value={job[field]}
                    onChange={handleChange}
                  >
                    <option>Full-time</option>
                    <option>Part-time</option>
                    <option>Contract</option>
                    <option>Internship</option>
                  </select>
                ) : (
                  <input
                    className="form-control jc-edit-input"
                    name={field}
                    value={job[field]}
                    onChange={handleChange}
                    placeholder={`Enter ${field.replace('_', ' ')}...`}
                    required={field === 'title' || field === 'location'}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="jc-edit-actions">
            <button
              type="button"
              className="jc-edit-cancel"
              onClick={() => window.history.back()}
            >
              Cancel
            </button>

            <button type="submit" className="jc-edit-submit">
              Update Job →
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
