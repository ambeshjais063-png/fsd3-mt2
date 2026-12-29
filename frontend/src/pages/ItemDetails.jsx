import React, { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import ItemForm from '../components/ItemForm';
import { deleteItem, getItemById, updateItem } from '../services/item.service';

const STATUS_OPTIONS = ['Open', 'Claimed', 'Returned'];

const formatDateTime = (value) => {
  if (!value) return 'N/A';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'N/A';
  return date.toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const formatDateOnly = (value) => {
  if (!value) return 'N/A';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'N/A';
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const fetchItem = useCallback(async () => {
    setLoading(true);
    setFeedback(null);
    try {
      const response = await getItemById(id);
      setItem(response.data);
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err.message || 'Unable to load item details.',
      });
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchItem();
  }, [fetchItem]);

  const handleStatusUpdate = async (newStatus) => {
    if (!item || item.status === newStatus) return;
    setUpdating(true);
    setFeedback(null);
    try {
      const response = await updateItem(item._id, { status: newStatus });
      setItem(response.data);
      setFeedback({
        type: 'success',
        message: `Report status updated to ${newStatus}.`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err.message || 'Failed to update status.',
      });
    } finally {
      setUpdating(false);
    }
  };

  const handleEditSubmit = async (payload) => {
    setUpdating(true);
    setFeedback(null);
    try {
      const response = await updateItem(item._id, payload);
      setItem(response.data);
      setIsEditing(false);
      setFeedback({
        type: 'success',
        message: 'Item details updated successfully.',
      });
      return true;
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err.message || 'Failed to update item details.',
      });
      return false;
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!item) return;
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete "${item.itemName}"?`
    );
    if (!confirmed) return;

    setUpdating(true);
    try {
      await deleteItem(item._id);
      navigate('/items', { replace: true });
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err.message || 'Failed to delete item report.',
      });
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <section className="page">
        <div className="card empty-state">
          <p className="loading-text">Loading item details...</p>
        </div>
      </section>
    );
  }

  if (!item) {
    return (
      <section className="page">
        <div className="card empty-state">
          <h2>Report not found</h2>
          <p>{feedback?.message || 'This item report may have been deleted.'}</p>
          <Link to="/items" className="btn btn-primary">
            Back to Browse Items
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page">
      <div className="breadcrumb">
        <Link to="/items">&larr; Back to Browse Items</Link>
      </div>

      {feedback && (
        <div
          className={`alert ${
            feedback.type === 'success' ? 'alert-success' : 'alert-error'
          }`}
          role="alert"
        >
          <span>{feedback.message}</span>
          <button
            type="button"
            className="alert-dismiss"
            onClick={() => setFeedback(null)}
            aria-label="Dismiss notification"
          >
            &times;
          </button>
        </div>
      )}

      {isEditing ? (
        <>
          <div className="page-header">
            <div>
              <h1>Edit Item Report</h1>
              <p className="page-subtitle">Modify the submitted report fields below.</p>
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setIsEditing(false)}
            >
              Cancel Edit
            </button>
          </div>
          <ItemForm
            initialData={item}
            onSubmit={handleEditSubmit}
            isSubmitting={updating}
            submitLabel="Save Changes"
          />
        </>
      ) : (
        <div className="details-layout">
          <article className="card details-main">
            <div className="details-top">
              <div className="badge-row">
                <StatusBadge type={item.reportType} />
                <StatusBadge status={item.status} />
                <span className="badge badge-category">{item.category}</span>
              </div>
              <h1>{item.itemName}</h1>
              <p className="details-description">{item.description}</p>
            </div>

            <div className="details-grid">
              <div className="detail-field">
                <span className="detail-label">Location</span>
                <span className="detail-value">{item.location}</span>
              </div>
              <div className="detail-field">
                <span className="detail-label">Report Date</span>
                <span className="detail-value">{formatDateOnly(item.reportDate)}</span>
              </div>
              <div className="detail-field">
                <span className="detail-label">Student Name</span>
                <span className="detail-value">{item.studentName}</span>
              </div>
              <div className="detail-field">
                <span className="detail-label">Roll Number</span>
                <span className="detail-value">{item.rollNumber}</span>
              </div>
              <div className="detail-field detail-field-full">
                <span className="detail-label">Contact Email</span>
                <a className="detail-value text-link" href={`mailto:${item.contactEmail}`}>
                  {item.contactEmail}
                </a>
              </div>
            </div>

            <div className="details-timestamps">
              <span>Created: {formatDateTime(item.createdAt)}</span>
              <span>Last Updated: {formatDateTime(item.updatedAt)}</span>
            </div>
          </article>

          <aside className="details-sidebar">
            <div className="card sidebar-card">
              <h2>Update Status</h2>
              <p className="sidebar-help">
                Mark this item as Claimed when a student verifies ownership, or
                Returned once handed over.
              </p>

              <div className="status-buttons">
                {STATUS_OPTIONS.map((statusOption) => {
                  const isCurrent = item.status === statusOption;
                  return (
                    <button
                      key={statusOption}
                      type="button"
                      disabled={updating || isCurrent}
                      className={`btn status-btn ${
                        isCurrent ? 'btn-status-active' : 'btn-secondary'
                      }`}
                      onClick={() => handleStatusUpdate(statusOption)}
                    >
                      {isCurrent ? `✓ ${statusOption} (Current)` : `Mark as ${statusOption}`}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="card sidebar-card">
              <h2>Manage Report</h2>
              <div className="manage-buttons">
                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled={updating}
                  onClick={() => setIsEditing(true)}
                >
                  Edit Details
                </button>
                <button
                  type="button"
                  className="btn btn-danger-outline"
                  disabled={updating}
                  onClick={handleDelete}
                >
                  Delete Report
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}

export default ItemDetails;
