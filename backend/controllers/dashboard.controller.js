const { Item } = require('../models/Item');

// GET /api/dashboard - Get item report statistics
const getDashboardStats = async (req, res, next) => {
  try {
    const [
      totalReports,
      totalLost,
      totalFound,
      totalOpen,
      totalClaimed,
      totalReturned,
      recentItems,
    ] = await Promise.all([
      Item.countDocuments(),
      Item.countDocuments({ reportType: 'Lost' }),
      Item.countDocuments({ reportType: 'Found' }),
      Item.countDocuments({ status: 'Open' }),
      Item.countDocuments({ status: 'Claimed' }),
      Item.countDocuments({ status: 'Returned' }),
      Item.find().sort({ createdAt: -1 }).limit(5),
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalReports,
        totalLost,
        totalFound,
        totalOpen,
        totalClaimed,
        totalReturned,
        recentItems,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDashboardStats };
