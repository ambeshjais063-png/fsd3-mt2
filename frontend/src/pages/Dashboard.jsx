import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { getDashboardStats } from '../services/dashboard.service';
import StatusBadge from '../components/StatusBadge';

const formatDate = (dateValue) => {
  if (!dateValue) return 'N/A';
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return 'N/A';
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

function Dashboard() {
  const [stats, setStats] = useState({
    totalReports: 0,
    totalLost: 0,
    totalFound: 0,
    totalOpen: 0,
    totalClaimed: 0,
    totalReturned: 0,
    recentItems: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await getDashboardStats();
      setStats(response.data);
    } catch (err) {
      setError(err.message || 'Unable to load dashboard statistics.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const statCards = [
    {
      label: 'Total Reports',
      value: stats.totalReports,
      tone: 'stat-total',
      hint: 'All submitted records',
    },
    {
      label: 'Lost Items',
      value: stats.totalLost,
      tone: 'stat-lost',
      hint: 'Reported missing on campus',
    },
    {
      label: 'Found Items',
      value: stats.totalFound,
      tone: 'stat-found',
      hint: 'Found and awaiting owner',
    },
    {
      label: 'Open Reports',
      value: stats.totalOpen,
      tone: 'stat-open',
      hint: 'Currently unresolved',
    },
    {
      label: 'Returned Items',
      value: stats.totalReturned,
      tone: 'stat-returned',
      hint: 'Successfully handed back',
    },
  ];

  return (
    <section className="page">
      <div className="hero-banner">
        <div>
          <p className="eyebrow">Campus Recovery Hub</p>
          <h1>Lost something on campus? Let&apos;s reunite it.</h1>
          <p className="hero-copy">
            Report lost or found belongings, search recent submissions, and track
            item return status in real time.
          </p>
        </div>
        <div className="hero-actions">
          <Link to="/report" className="btn btn-light">
            + Report an Item
          </Link>
          <Link to="/items" className="btn btn-ghost-light">
            Browse All Items
          </Link>
        </div>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          <span>{error}</span>
          <button type="button" className="btn btn-sm btn-secondary" onClick={fetchStats}>
            Retry
          </button>
        </div>
      )}

      <div className="stats-grid">
        {statCards.map((card) => (
          <div key={card.label} className={`card stat-card ${card.tone}`}>
            <p className="stat-label">{card.label}</p>
            <p className="stat-value">{loading ? '—' : card.value}</p>
            <p className="stat-hint">{card.hint}</p>
          </div>
        ))}
      </div>

      <div className="card recent-section">
        <div className="section-header">
          <div>
            <h2>Recent Item Reports</h2>
            <p className="section-subtitle">
              Latest submissions stored in MongoDB
              {!loading && stats.totalClaimed > 0
                ? ` · ${stats.totalClaimed} currently claimed`
                : ''}
            </p>
          </div>
          <Link to="/items" className="btn btn-secondary btn-sm">
            View All &rarr;
          </Link>
        </div>

        {loading ? (
          <p className="loading-text">Loading recent reports...</p>
        ) : stats.recentItems && stats.recentItems.length > 0 ? (
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Type</th>
                  <th>Category</th>
                  <th>Location</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentItems.map((item) => (
                  <tr key={item._id}>
                    <td>
                      <strong>{item.itemName}</strong>
                      <div className="table-sub">
                        {item.studentName} &middot; {item.rollNumber}
                      </div>
                    </td>
                    <td>
                      <StatusBadge type={item.reportType} />
                    </td>
                    <td>{item.category}</td>
                    <td>{item.location}</td>
                    <td>{formatDate(item.reportDate)}</td>
                    <td>
                      <StatusBadge status={item.status} />
                    </td>
                    <td>
                      <Link to={`/items/${item._id}`} className="text-link">
                        Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-inline">
            <p>No reports have been submitted yet.</p>
            <Link to="/report" className="btn btn-primary btn-sm">
              Submit First Report
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export default Dashboard;
