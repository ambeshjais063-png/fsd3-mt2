import React from 'react';

const STATUS_CLASS_MAP = {
  Open: 'badge-status-open',
  Claimed: 'badge-status-claimed',
  Returned: 'badge-status-returned',
};

const TYPE_CLASS_MAP = {
  Lost: 'badge-type-lost',
  Found: 'badge-type-found',
};

function StatusBadge({ status, type }) {
  if (type) {
    const className = TYPE_CLASS_MAP[type] || 'badge-default';
    return <span className={`badge ${className}`}>{type}</span>;
  }

  const className = STATUS_CLASS_MAP[status] || 'badge-default';
  return (
    <span className={`badge ${className}`}>
      <span className="badge-dot" aria-hidden="true" />
      {status || 'Open'}
    </span>
  );
}

export default StatusBadge;
