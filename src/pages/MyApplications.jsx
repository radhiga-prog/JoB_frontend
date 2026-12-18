
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  getApiError,
  getListItems,
  getMyApplications,
} from '../services/api.js';

function statusClass(status = '') {
  const value = status.toLowerCase();

  if (['accepted', 'shortlisted', 'interview'].includes(value)) {
    return 'jc-status-positive';
  }

  if (['rejected', 'withdrawn'].includes(value)) {
    return 'jc-status-muted';
  }

  return 'jc-status-pending';
}

export default function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getMyApplications()
      .then((data) => setApplications(getListItems(data)))
      .catch((requestError) => setError(getApiError(requestError)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="jc-applications-page">
      <div className="container py-5">

        <section className="jc-applications-hero">
          <div>
            <span className="jc-applications-eyebrow">
              YOUR JOB SEARCH
            </span>
            <h1>My applications</h1>
            <p>
              Track your applications, check their latest status,
              and stay updated on your career opportunities.
            </p>
          </div>

          <div className="jc-applications-hero-icon">
            <i className="bi bi-file-earmark-person" />
          </div>
        </section>

        <div className="jc-applications-heading">
          <div>
            <span>APPLICATION TRACKER</span>
            <h2>Your submitted applications</h2>
          </div>
          {!loading && !error && (
            <div className="jc-applications-count">
              <i className="bi bi-send me-2" />
              {applications.length} applications
            </div>
          )}
        </div>

        {loading && (
          <div className="jc-applications-message">
            <span className="spinner-border spinner-border-sm me-2" />
            Loading applications...
          </div>
        )}

        {error && (
          <div className="alert alert-warning" role="alert">
            {error}
          </div>
        )}

        {!loading && !error && applications.length === 0 && (
          <div className="jc-applications-empty">
            <div className="jc-applications-empty-icon">
              <i className="bi bi-send" />
            </div>
            <h2>No applications yet</h2>
            <p>
              Your applications will appear here after you apply
              for a job. Start exploring opportunities today.
            </p>
            <Link className="jc-applications-explore" to="/jobs">
              <i className="bi bi-search me-2" />
              Explore jobs
            </Link>
          </div>
        )}

        {!loading && !error && applications.length > 0 && (
          <div className="jc-application-list">
            {applications.map((application) => {
              const job = application.job || {};
              const title =
                job.title || application.job_title || 'Job application';
              const company =
                job.company_name ||
                job.company ||
                application.company_name ||
                '';
              const status = application.status || 'Pending';

              return (
                <article
                  className="jc-application-card"
                  key={application.id}
                >
                  <div className="jc-application-company-icon">
                    <i className="bi bi-buildings" />
                  </div>

                  <div className="jc-application-info">
                    <h3>{title}</h3>

                    <p className="jc-application-company">
                      {company || 'Company not specified'}
                      {job.location ? ` · ${job.location}` : ''}
                    </p>

                    <span className="jc-application-date">
                      <i className="bi bi-calendar3 me-2" />
                      Applied{' '}
                      {application.created_at
                        ? new Date(application.created_at).toLocaleDateString()
                        : 'Date unavailable'}
                    </span>
                  </div>

                  <div className="jc-application-actions">
                    <span className={`jc-application-status ${statusClass(status)}`}>
                      <span className="jc-status-dot" />
                      {status}
                    </span>

                    {job.id && (
                      <Link
                        className="jc-application-view"
                        to={`/jobs/${job.id}`}
                      >
                        View job
                        <i className="bi bi-arrow-up-right" />
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}

      </div>
    </main>
  );
}
