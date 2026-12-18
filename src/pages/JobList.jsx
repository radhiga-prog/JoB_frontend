
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import JobCard from '../components/JobCard.jsx';
import { getApiError, getJobs, getListItems } from '../services/api.js';

export default function JobList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    search: '',
    location: '',
    employment_type: '',
  });
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const query = searchParams.toString();

  useEffect(() => {
    const nextFilters = {
      search: searchParams.get('search') || '',
      location: searchParams.get('location') || '',
      employment_type: searchParams.get('employment_type') || '',
    };

    setFilters(nextFilters);
    setLoading(true);
    setError('');

    getJobs(
      Object.fromEntries(
        Object.entries(nextFilters).filter(([, value]) => value)
      )
    )
      .then((data) => setJobs(getListItems(data)))
      .catch((requestError) => setError(getApiError(requestError)))
      .finally(() => setLoading(false));
  }, [query]);

  function updateFilter(event) {
    setFilters({ ...filters, [event.target.name]: event.target.value });
  }

  function submitSearch(event) {
    event.preventDefault();
    const next = new URLSearchParams();

    Object.entries(filters).forEach(([key, value]) => {
      if (value.trim()) next.set(key, value.trim());
    });

    setSearchParams(next);
  }

  function clearFilters() {
    setFilters({ search: '', location: '', employment_type: '' });
    setSearchParams({});
  }

  return (
    <main className="jc-jobs-page">
      <section className="jc-jobs-hero">
        <div className="container">
          <span className="jc-jobs-eyebrow">
            <i className="bi bi-stars" /> FIND YOUR NEXT OPPORTUNITY
          </span>
          <h1>Explore opportunities.</h1>
          <p>
            Discover roles that match your skills, interests, and career goals.
          </p>
          <div className="jc-jobs-hero-icon">
            <i className="bi bi-briefcase-fill" />
          </div>
        </div>
      </section>

      <section className="jc-jobs-content">
        <div className="container">
          <form className="jc-jobs-filter" onSubmit={submitSearch}>
            <div className="jc-jobs-filter-heading">
              <div>
                <span>SEARCH JOBS</span>
                <h2>Find the right role</h2>
              </div>
              <i className="bi bi-sliders" />
            </div>

            <div className="row g-3 align-items-end">
              <div className="col-lg-4 col-md-6">
                <label htmlFor="job-search">Job title or keyword</label>
                <div className="jc-jobs-input">
                  <i className="bi bi-search" />
                  <input
                    id="job-search"
                    name="search"
                    value={filters.search}
                    onChange={updateFilter}
                    placeholder="e.g. Python Developer"
                  />
                </div>
              </div>

              <div className="col-lg-3 col-md-6">
                <label htmlFor="job-location">Location</label>
                <div className="jc-jobs-input">
                  <i className="bi bi-geo-alt" />
                  <input
                    id="job-location"
                    name="location"
                    value={filters.location}
                    onChange={updateFilter}
                    placeholder="City or region"
                  />
                </div>
              </div>

              <div className="col-lg-3 col-md-6">
                <label htmlFor="job-type">Employment type</label>
                <select
                  className="jc-jobs-select"
                  id="job-type"
                  name="employment_type"
                  value={filters.employment_type}
                  onChange={updateFilter}
                >
                  <option value="">All types</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Internship">Internship</option>
                </select>
              </div>

              <div className="col-lg-2 col-md-6 d-grid">
                <button className="jc-jobs-search-btn" type="submit">
                  <i className="bi bi-search" /> Search
                </button>
              </div>
            </div>

            <button
              type="button"
              className="jc-jobs-clear"
              onClick={clearFilters}
            >
              <i className="bi bi-arrow-counterclockwise" /> Clear filters
            </button>
          </form>

          <div className="jc-jobs-results-heading">
            <div>
              <span>YOUR CAREER JOURNEY</span>
              <h2>Available opportunities</h2>
            </div>
            {!loading && !error && (
              <div className="jc-jobs-count">
                <strong>{jobs.length}</strong>
                <span>{jobs.length === 1 ? 'job found' : 'jobs found'}</span>
              </div>
            )}
          </div>

          {loading && (
            <div className="jc-jobs-message">
              <span className="spinner-border spinner-border-sm text-primary" />
              {' '}Finding opportunities...
            </div>
          )}

          {error && (
            <div className="alert alert-warning" role="alert">{error}</div>
          )}

          {!loading && !error && jobs.length === 0 && (
            <div className="jc-jobs-empty">
              <div><i className="bi bi-search" /></div>
              <h3>No matching jobs found</h3>
              <p>
                Try another keyword or location, or clear your filters to
                explore all available jobs.
              </p>
              <button type="button" onClick={clearFilters}>
                Clear all filters
              </button>
            </div>
          )}

          {!loading && !error && jobs.length > 0 && (
            <div className="row g-4">
              {jobs.map((job) => (
                <div className="col-md-6 col-xl-4" key={job.id}>
                  <JobCard job={job} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
