
import { useState } from 'react';

export default function CompanyProfile() {
  const [company, setCompany] = useState({
    company_name: '',
    description: '',
    website: '',
    location: '',
  });

  function handleChange(e) {
    setCompany({
      ...company,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert('Company profile updated successfully!');
  }

  return (
    <main className="jc-company-profile-page">
      <div className="container py-4 py-lg-5">

        <section className="jc-cprofile-hero">
          <div>
            <span className="jc-company-eyebrow">EMPLOYER WORKSPACE</span>
            <h1>Company Profile</h1>
            <p>Showcase your company and share your information.</p>
          </div>
          <div className="jc-cprofile-hero-icon">◉</div>
        </section>

        <section className="jc-cprofile-card">
          <div className="jc-cprofile-heading">
            <div>
              <span className="jc-company-eyebrow">COMPANY DETAILS</span>
              <h2>Basic Information</h2>
              <p>Enter your company information below.</p>
            </div>
            <div className="jc-cprofile-symbol">✦</div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="jc-cprofile-form-grid">

              <div className="jc-cprofile-field full">
                <label htmlFor="company_name">Company Name *</label>
                <input
                  id="company_name"
                  type="text"
                  name="company_name"
                  value={company.company_name}
                  onChange={handleChange}
                  placeholder="Enter your company name"
                  required
                />
              </div>

              <div className="jc-cprofile-field full">
                <label htmlFor="description">Company Description</label>
                <textarea
                  id="description"
                  name="description"
                  rows="5"
                  value={company.description}
                  onChange={handleChange}
                  placeholder="Tell candidates about your company..."
                />
              </div>

              <div className="jc-cprofile-field">
                <label htmlFor="website">Company Website</label>
                <input
                  id="website"
                  type="url"
                  name="website"
                  value={company.website}
                  onChange={handleChange}
                  placeholder="https://example.com"
                />
              </div>

              <div className="jc-cprofile-field">
                <label htmlFor="location">Company Location</label>
                <input
                  id="location"
                  type="text"
                  name="location"
                  value={company.location}
                  onChange={handleChange}
                  placeholder="Enter company location"
                />
              </div>

            </div>

            <div className="jc-cprofile-footer">
              <p>* Required field</p>
              <button type="submit" className="jc-company-primary-btn">
                Update Profile →
              </button>
            </div>
          </form>
        </section>

      </div>
    </main>
  );
}
