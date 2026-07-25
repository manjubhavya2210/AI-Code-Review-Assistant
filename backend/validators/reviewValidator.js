const { body, validationResult } = require('express-validator');

const validateReviewRequest = [
  body('language').trim().notEmpty().withMessage('Programming language is required'),
  body('sourceCode')
    .notEmpty()
    .withMessage('Source code is required')
    .isLength({ min: 5 })
    .withMessage('Source code must be at least 5 characters long')
    .isLength({ max: 50000 })
    .withMessage('Source code is too long (maximum 50,000 characters)'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: errors.array()[0].msg,
        errors: errors.array(),
      });
    }
    next();
  },
];

module.exports = { validateReviewRequest };
