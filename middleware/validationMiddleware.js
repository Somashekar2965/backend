const Joi = require('joi');

const reportSchema = Joi.object({
  resourceType: Joi.string().valid('water', 'electricity', 'waste').required(),
  quantity: Joi.number().min(0).max(1000).required(),
  wasteType: Joi.string().optional(),
  communityId: Joi.string().required()
});

const validateReport = (req, res, next) => {
  const { error } = reportSchema.validate(req.body);
  if (error) {
    const err = new Error('Validation Error');
    err.details = error.details;
    return next(err);
  }
  next();
};

module.exports = { validateReport };