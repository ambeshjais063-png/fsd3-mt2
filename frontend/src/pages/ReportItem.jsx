import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ItemForm from '../components/ItemForm';
import { createItem } from '../services/item.service';

function ReportItem() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleCreate = async (payload) => {
    setIsSubmitting(true);
    setFeedback(null);
    try {
      const response = await createItem(payload);
      const createdId = response?.data?._id;
      setFeedback({
        type: 'success',
        message: 'Item report submitted successfully with status Open.',
        itemId: createdId,
      });
      return true;
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err.message || 'Failed to submit item report.',
      });
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Module 1 &middot; Report Submission</p>
          <h1>Report a Lost or Found Item</h1>
          <p className="page-subtitle">
            Share clear item details and contact information so the owner or finder
            can reach you quickly.
          </p>
        </div>
        <Link to="/items" className="btn btn-secondary">
          Browse Reports
        </Link>
      </div>

      {feedback && (
        <div
          className={`alert ${
            feedback.type === 'success' ? 'alert-success' : 'alert-error'
          }`}
          role="alert"
        >
          <span>{feedback.message}</span>
          {feedback.type === 'success' && feedback.itemId && (
            <button
              type="button"
              className="btn btn-sm btn-primary"
              onClick={() => navigate(`/items/${feedback.itemId}`)}
            >
              View Report
            </button>
          )}
        </div>
      )}

      <ItemForm
        onSubmit={handleCreate}
        isSubmitting={isSubmitting}
        submitLabel="Submit Report"
      />
    </section>
  );
}

export default ReportItem;
