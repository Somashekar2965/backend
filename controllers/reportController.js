const reportService = require('../services/reportService');
const ecoScoreService = require('../services/ecoScoreService');

exports.createReport = async (req, res, next) => {
  try {
    const { resourceType, quantity, wasteType, communityId } = req.body;
    const userId = req.user.userId;
    
    const report = await reportService.createReport({
      userId,
      communityId,
      resourceType,
      quantity: parseFloat(quantity),
      wasteType
    });

    // Update eco score
    await ecoScoreService.updateUserScore(userId, resourceType, quantity);

    res.status(201).json({
      success: true,
      report,
      message: 'Report submitted successfully'
    });
  } catch (error) {
    next(error);
  }
};

exports.getUserReports = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const reports = await reportService.getUserReports(userId);
    res.json({ success: true, reports });
  } catch (error) {
    next(error);
  }
};

exports.getCommunityReports = async (req, res, next) => {
  try {
    const { communityId } = req.params;
    const reports = await reportService.getCommunityReports(communityId);
    res.json({ success: true, reports });
  } catch (error) {
    next(error);
  }
};