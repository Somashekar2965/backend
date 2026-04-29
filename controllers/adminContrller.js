const adminController = require('../services/adminService');

exports.getGlobalStats = async (req, res, next) => {
  try {
    const stats = await adminController.getGlobalStats();
    res.json({ success: true, stats });
  } catch (error) {
    next(error);
  }
};

exports.resetCommunity = async (req, res, next) => {
  try {
    const { id: communityId } = req.params;
    await adminController.resetCommunity(communityId);
    res.json({ success: true, message: 'Community reset successfully' });
  } catch (error) {
    next(error);
  }
};