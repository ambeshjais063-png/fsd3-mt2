import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import ItemList from '../components/ItemList';
import { ITEM_CATEGORIES, REPORT_TYPES } from '../components/ItemForm';
import { getItems, updateItem, deleteItem } from '../services/item.service';

const STATUS_FILTERS = ['All', 'Open', 'Claimed', 'Returned'];

function BrowseItems() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [reportType, setReportType] = useState('All');
  const [category, setCategory] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const loadItems = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getItems({
        search,
        reportType,
        category,
        status: statusFilter,
      });
      setItems(response.data || []);
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err.message || 'Unable to load reported items.',
      });
    } finally {
      setLoading(false);
    }
  }, [search, reportType, category, statusFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadItems();
    }, 220);
    return () => clearTimeout(timer);
  }, [loadItems]);

  const handleStatusChange = async (id, nextStatus) => {
    setBusyId(id);
    setFeedback(null);
    try {
      const response = await updateItem(id, { status: nextStatus });
      const updated = response.data;
      setItems((prev) =>
        prev.map((item) => (item._id === id ? updated : item))
      );
      setFeedback({
        type: 'success',
        message: `Item status updated to ${nextStatus}.`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err.message || 'Failed to update item status.',
      });
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id, itemName) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the report for "${itemName}"?`
    );
    if (!confirmed) return;

    setBusyId(id);
    setFeedback(null);
    try {
      await deleteItem(id);
      setItems((prev) => prev.filter((item) => item._id !== id));
      setFeedback({
        type: 'success',
        message: `Deleted report "${itemName}".`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err.message || 'Failed to delete item report.',
      });
    } finally {
      setBusyId(null);
    }
  };

  const handleResetFilters = () => {
    setSearch('');
    setReportType('All');
    setCategory('All');
    setStatusFilter('All');
  };

  const hasFilters =
    search.trim() !== '' ||
    reportType !== 'All' ||
    category !== 'All' ||
    statusFilter !== 'All';

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Module 2 &middot; Browse &amp; Manage</p>
          <h1>Browse Reported Items</h1>
          <p className="page-subtitle">
            Search by item name, filter by report type or category, and manage item
            status.
          </p>
        </div>
        <Link to="/report" className="btn btn-primary">
          + Report Item
        </Link>
      </div>

      <div className="card filter-bar">
        <div className="filter-group filter-search">
          <label htmlFor="search">Search by Item Name</label>
          <input
            id="search"
            type="search"
            placeholder="Search laptop, ID card, bottle..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="reportType">Type</label>
          <select
            id="reportType"
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
          >
            <option value="All">All Types</option>
            {REPORT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            {ITEM_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            {STATUS_FILTERS.map((st) => (
              <option key={st} value={st}>
                {st === 'All' ? 'All Statuses' : st}
              </option>
            ))}
          </select>
        </div>

        {hasFilters && (
          <div className="filter-reset">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleResetFilters}
            >
              Reset
            </button>
          </div>
        )}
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

      <div className="results-bar">
        <span>
          {loading
            ? 'Loading reports...'
            : `Showing ${items.length} ${items.length === 1 ? 'report' : 'reports'}`}
        </span>
      </div>

      {loading ? (
        <div className="card empty-state">
          <p className="loading-text">Fetching items from server...</p>
        </div>
      ) : (
        <ItemList
          items={items}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
          busyId={busyId}
        />
      )}
    </section>
  );
}

export default BrowseItems;
