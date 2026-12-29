import React from 'react';
import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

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

function ItemList({ items, onStatusChange, onDelete, busyId = null }) {
  if (!items || items.length === 0) {
    return (
      <div className="card empty-state">
        <h3>No item reports found</h3>
        <p>Try adjusting your search or filter criteria, or submit a new report.</p>
        <Link to="/report" className="btn btn-primary">
          Report an Item
        </Link>
      </div>
    );
  }

  return (
    <div className="items-grid">
      {items.map((item) => {
        const isBusy = busyId === item._id;

        return (
          <article key={item._id} className="card item-card">
            <div className="item-card-top">
              <div className="badge-row">
                <StatusBadge type={item.reportType} />
                <StatusBadge status={item.status} />
              </div>
              <span className="item-category">{item.category}</span>
            </div>

            <div className="item-card-body">
              <h3 className="item-title">
                <Link to={`/items/${item._id}`}>{item.itemName}</Link>
              </h3>
              <p className="item-description">{item.description}</p>

              <dl className="item-meta">
                <div>
                  <dt>Location</dt>
                  <dd>{item.location}</dd>
                </div>
                <div>
                  <dt>Date</dt>
                  <dd>{formatDate(item.reportDate)}</dd>
                </div>
                <div>
                  <dt>Reported by</dt>
                  <dd>
                    {item.studentName} ({item.rollNumber})
                  </dd>
                </div>
              </dl>
            </div>

            <div className="item-card-footer">
              <Link to={`/items/${item._id}`} className="btn btn-secondary btn-sm">
                View Details
              </Link>

              <div className="item-card-actions">
                {onStatusChange && item.status === 'Open' && (
                  <button
                    type="button"
                    className="btn btn-warning-outline btn-sm"
                    disabled={isBusy}
                    onClick={() => onStatusChange(item._id, 'Claimed')}
                  >
                    Mark Claimed
                  </button>
                )}
                {onStatusChange && item.status !== 'Returned' && (
                  <button
                    type="button"
                    className="btn btn-success-outline btn-sm"
                    disabled={isBusy}
                    onClick={() => onStatusChange(item._id, 'Returned')}
                  >
                    Mark Returned
                  </button>
                )}
                {onDelete && (
                  <button
                    type="button"
                    className="btn btn-danger-outline btn-sm"
                    disabled={isBusy}
                    onClick={() => onDelete(item._id, item.itemName)}
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default ItemList;
