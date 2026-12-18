
import { useState } from 'react';
import { Link } from 'react-router-dom';
import api, { getApiError } from '../../services/api.js';

export default function CompanyDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [company, setCompany] = useState({
    company_name: '',
    description: '',
    website: '',
    location: '',
    is_approved: false,
  });

  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const menuItems = [
    { id: 'dashboard', label: 'Overview', icon: '⌂' },
    { id: 'jobs', label: 'Job Dashboard', icon: '▤' },
    { id: 'post', label: 'Post Job', icon: '+' },
    { id: 'myjobs', label: 'My Jobs', icon: '▣' },
    { id: 'applicants', label: 'Applicants', icon: '♙' },
    { id: 'profile', label: 'Company Profile', icon: '◉' },
  ];

  async function loadCompanyProfile() {
    setLoading(true);
    setError('');
    setMessage('');

    try {
      const { data } = await api.get('/accounts/company/profile/');
      setCompany({
        company_name: data.company_name || '',
        description: data.description || '',
        website: data.website || '',
        location: data.location || '',
        is_approved: data.is_approved || false,
      });
      setLoaded(true);
      setEditing(false);
    } catch (err) {
      setError(getApiError(err));
      setLoaded(false);
    } finally {
      setLoading(false);
    }
  }

  function handleTabChange(tab) {
    setActiveTab(tab);
    setMessage('');
    setError('');

    if (tab === 'profile') {
      loadCompanyProfile();
    }
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setCompany((previous) => ({ ...previous, [name]: value }));
  }

  async function handleSave(event) {
    event.preventDefault();

    if (!company.company_name.trim()) {
      setError('Company Name is required.');
      return;
    }

    setSaving(true);
    setError('');
    setMessage('');

    try {
      const payload = {
        company_name: company.company_name.trim(),
        description: company.description,
        website: company.website.trim(),
        location: company.location.trim(),
      };

      const { data } = await api.patch(
        '/accounts/company/profile/',
        payload
      );

      setCompany({
        company_name: data.company_name || '',
        description: data.description || '',
        website: data.website || '',
        location: data.location || '',
        is_approved: data.is_approved || false,
      });

      setEditing(false);
      setLoaded(true);
      setMessage('Company profile updated successfully!');
    } catch (err) {
      setError(getApiError(err));
    } finally {
      setSaving(false);
    }
  }

  const activeItem = menuItems.find((item) => item.id === activeTab);

  return (
    <main className="jc-company-page">
      <div className="container py-4 py-lg-5">

        <section className="jc-company-hero mb-4">
          <div>
            <span className="jc-company-eyebrow">EMPLOYER WORKSPACE</span>
            <h1>Company Dashboard</h1>
            <p>Manage your hiring activities and company information.</p>
          </div>
          <div className="jc-company-hero-icon">⌂</div>
        </section>

        <div className="jc-company-layout">
          <aside className="jc-company-sidebar">
            <div className="jc-company-sidebar-title">WORKSPACE</div>

            {menuItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`jc-company-menu ${
                  activeTab === item.id ? 'active' : ''
                }`}
                onClick={() => handleTabChange(item.id)}
              >
                <span className="jc-company-menu-icon">{item.icon}</span>
                {item.label}
                {activeTab === item.id && (
                  <span className="jc-company-menu-arrow">›</span>
                )}
              </button>
            ))}

            <div className="jc-company-sidebar-note">
              <span>✦</span>
              <strong>Build your team</strong>
              <p>Find the right people for your company.</p>
            </div>
          </aside>

          <section className="jc-company-content">
            <div className="jc-company-section-heading">
              <div>
                <span className="jc-company-eyebrow">YOUR WORKSPACE</span>
                <h2>{activeItem?.label}</h2>
              </div>
              <span className="jc-company-status">
                {company.is_approved ? '✓ Approved' : '● Employer Portal'}
              </span>
            </div>

            {activeTab === 'dashboard' && (
              <div>
                <div className="jc-company-welcome">
                  <div>
                    <h3>Welcome to your workspace!</h3>
                    <p>Everything you need to manage your hiring process is here.</p>
                  </div>
                  <span>✦</span>
                </div>

                <div className="jc-company-card-grid">
                  <article className="jc-company-action-card">
                    <span className="jc-company-card-icon">▤</span>
                    <h3>Job Management</h3>
                    <p>Manage and review your job opportunities.</p>
                    <button onClick={() => handleTabChange('jobs')}>
                      View Jobs <span>→</span>
                    </button>
                  </article>

                  <article className="jc-company-action-card">
                    <span className="jc-company-card-icon purple">♙</span>
                    <h3>Applicants</h3>
                    <p>View applications received for your jobs.</p>
                    <button onClick={() => handleTabChange('applicants')}>
                      View Applicants <span>→</span>
                    </button>
                  </article>

                  <article className="jc-company-action-card">
                    <span className="jc-company-card-icon">◉</span>
                    <h3>Company Profile</h3>
                    <p>Keep your company information up to date.</p>
                    <button onClick={() => handleTabChange('profile')}>
                      View Profile <span>→</span>
                    </button>
                  </article>
                </div>
              </div>
            )}

            {activeTab === 'jobs' && (
              <div className="jc-company-panel">
                <span className="jc-company-panel-icon">▤</span>
                <h3>Manage Job Opportunities</h3>
                <p>View your existing job posts or create a new opportunity.</p>
                <div className="jc-company-actions">
                  <Link to="/company/my-jobs" className="jc-company-primary-btn">
                    My Jobs →
                  </Link>
                  <Link to="/company/post-job" className="jc-company-secondary-btn">
                    + Post New Job
                  </Link>
                </div>
              </div>
            )}

            {activeTab === 'post' && (
              <div className="jc-company-panel">
                <span className="jc-company-panel-icon">＋</span>
                <h3>Create a Job Opportunity</h3>
                <p>Publish a new opening and connect with potential candidates.</p>
                <Link to="/company/post-job" className="jc-company-primary-btn">
                  Open Post Job Form →
                </Link>
              </div>
            )}

            {activeTab === 'myjobs' && (
              <div className="jc-company-panel">
                <span className="jc-company-panel-icon">▣</span>
                <h3>Your Posted Jobs</h3>
                <p>Review and manage the job opportunities posted by your company.</p>
                <Link to="/company/my-jobs" className="jc-company-primary-btn">
                  Manage Jobs →
                </Link>
              </div>
            )}

            {activeTab === 'applicants' && (
              <div className="jc-company-panel">
                <span className="jc-company-panel-icon">♙</span>
                <h3>Applicant Management</h3>
                <p>Review applications and manage candidates for your jobs.</p>
                <Link to="/company/applicants" className="jc-company-primary-btn">
                  View Applicants →
                </Link>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="jc-company-profile">
                <div className="jc-company-profile-heading">
                  <div>
                    <h3>Company Information</h3>
                    <p>Manage your public company details.</p>
                  </div>

                  {!editing && loaded && (
                    <button
                      className="jc-company-secondary-btn"
                      onClick={() => {
                        setEditing(true);
                        setMessage('');
                        setError('');
                      }}
                    >
                      ✎ Edit Profile
                    </button>
                  )}
                </div>

                {loading && <p className="jc-company-feedback">Loading company profile...</p>}

                {error && <div className="jc-company-alert error">{error}</div>}
                {message && <div className="jc-company-alert success">{message}</div>}

                {!loading && loaded && (
                  <div className="jc-company-profile-body">
                    {editing ? (
                      <form onSubmit={handleSave}>
                        <div className="jc-company-form-grid">
                          <div className="jc-company-field full">
                            <label>Company Name</label>
                            <input
                              name="company_name"
                              value={company.company_name}
                              onChange={handleChange}
                              required
                            />
                          </div>

                          <div className="jc-company-field full">
                            <label>Description</label>
                            <textarea
                              name="description"
                              rows="4"
                              value={company.description}
                              onChange={handleChange}
                            />
                          </div>

                          <div className="jc-company-field">
                            <label>Website</label>
                            <input
                              type="url"
                              name="website"
                              value={company.website}
                              onChange={handleChange}
                              placeholder="https://example.com"
                            />
                          </div>

                          <div className="jc-company-field">
                            <label>Location</label>
                            <input
                              name="location"
                              value={company.location}
                              onChange={handleChange}
                            />
                          </div>
                        </div>

                        <div className="jc-company-actions mt-4">
                          <button
                            className="jc-company-primary-btn"
                            type="submit"
                            disabled={saving}
                          >
                            {saving ? 'Saving...' : 'Save Changes'}
                          </button>
                          <button
                            className="jc-company-secondary-btn"
                            type="button"
                            disabled={saving}
                            onClick={loadCompanyProfile}
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    ) : (
                      <>
                        <div className="jc-company-info-row">
                          <span>Company Name</span>
                          <strong>{company.company_name || '-'}</strong>
                        </div>
                        <div className="jc-company-info-row">
                          <span>Description</span>
                          <strong>{company.description || '-'}</strong>
                        </div>
                        <div className="jc-company-info-row">
                          <span>Website</span>
                          <strong>{company.website || '-'}</strong>
                        </div>
                        <div className="jc-company-info-row">
                          <span>Location</span>
                          <strong>{company.location || '-'}</strong>
                        </div>
                        <div className="jc-company-info-row">
                          <span>Approval Status</span>
                          <strong className={company.is_approved ? 'approved' : 'pending'}>
                            {company.is_approved ? 'Approved' : 'Pending'}
                          </strong>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
