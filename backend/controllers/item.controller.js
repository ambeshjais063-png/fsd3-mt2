const mongoose = require('mongoose');
const {
  Item,
  REPORT_TYPES,
  ITEM_CATEGORIES,
  ITEM_STATUSES,
} = require('../models/Item');

const formatValidationError = (error) => {
  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors).map((err) => err.message);
    return { status: 400, message: messages.join('. '), errors: messages };
  }
  if (error.name === 'CastError') {
    return { status: 400, message: `Invalid value for ${error.path}` };
  }
  return null;
};

// POST /api/items - Create a new lost/found item report
const createItem = async (req, res, next) => {
  try {
    const {
      itemName,
      description,
      reportType,
      category,
      location,
      reportDate,
      studentName,
      rollNumber,
      contactEmail,
    } = req.body;

    // Initial status of every new report must always be "Open"
    const item = await Item.create({
      itemName,
      description,
      reportType,
      category,
      location,
      reportDate: reportDate || Date.now(),
      studentName,
      rollNumber,
      contactEmail,
      status: 'Open',
    });

    res.status(201).json({
      success: true,
      message: 'Item report submitted successfully',
      data: item,
    });
  } catch (error) {
    const formatted = formatValidationError(error);
    if (formatted) {
      return res.status(formatted.status).json({
        success: false,
        message: formatted.message,
        errors: formatted.errors,
      });
    }
    next(error);
  }
};

// GET /api/items - Get all item reports with optional search and filters
const getAllItems = async (req, res, next) => {
  try {
    const { search, reportType, category, status } = req.query;
    const filter = {};

    if (search && search.trim()) {
      const escapedSearch = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.itemName = { $regex: escapedSearch, $options: 'i' };
    }

    if (reportType && reportType !== 'All') {
      if (!REPORT_TYPES.includes(reportType)) {
        return res.status(400).json({
          success: false,
          message: `Invalid reportType. Allowed values: ${REPORT_TYPES.join(', ')}`,
        });
      }
      filter.reportType = reportType;
    }

    if (category && category !== 'All') {
      if (!ITEM_CATEGORIES.includes(category)) {
        return res.status(400).json({
          success: false,
          message: `Invalid category. Allowed values: ${ITEM_CATEGORIES.join(', ')}`,
        });
      }
      filter.category = category;
    }

    if (status && status !== 'All') {
      if (!ITEM_STATUSES.includes(status)) {
        return res.status(400).json({
          success: false,
          message: `Invalid status. Allowed values: ${ITEM_STATUSES.join(', ')}`,
        });
      }
      filter.status = status;
    }

    const items = await Item.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: items.length,
      data: items,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/items/:id - Get details of a single item report
const getItemById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid item ID format',
      });
    }

    const item = await Item.findById(id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item report not found',
      });
    }

    res.status(200).json({
      success: true,
      data: item,
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/items/:id - Update item details or status
const updateItem = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid item ID format',
      });
    }

    const allowedFields = [
      'itemName',
      'description',
      'reportType',
      'category',
      'location',
      'reportDate',
      'studentName',
      'rollNumber',
      'contactEmail',
      'status',
    ];

    const updates = {};
    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide at least one field to update',
      });
    }

    const item = await Item.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item report not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Item report updated successfully',
      data: item,
    });
  } catch (error) {
    const formatted = formatValidationError(error);
    if (formatted) {
      return res.status(formatted.status).json({
        success: false,
        message: formatted.message,
        errors: formatted.errors,
      });
    }
    next(error);
  }
};

// DELETE /api/items/:id - Delete an item report
const deleteItem = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid item ID format',
      });
    }

    const item = await Item.findByIdAndDelete(id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item report not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Item report deleted successfully',
      data: item,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createItem,
  getAllItems,
  getItemById,
  updateItem,
  deleteItem,
};
