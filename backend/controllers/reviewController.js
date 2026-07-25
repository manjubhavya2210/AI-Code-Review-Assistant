const prisma = require('../config/prisma');
const { generateCodeReview } = require('../services/aiService');

/**
 * @desc    Submit code for AI review
 * @route   POST /api/review
 * @access  Private
 */
const createReview = async (req, res, next) => {
  try {
    const { language, sourceCode, userPrompt } = req.body;

    // Call AI Review service
    const { markdown, score } = await generateCodeReview(language, sourceCode, userPrompt);

    // Save review record to SQLite
    const review = await prisma.review.create({
      data: {
        userId: req.user.id,
        language: language.toLowerCase(),
        sourceCode,
        aiReview: markdown,
        score,
      },
    });

    res.status(201).json({
      success: true,
      message: 'Code review generated successfully',
      review: {
        ...review,
        _id: review.id,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get user review history with search, filtering, sorting, and pagination
 * @route   GET /api/review/history
 * @access  Private
 */
const getReviewHistory = async (req, res, next) => {
  try {
    const {
      search,
      language,
      sort = 'newest',
      page = 1,
      limit = 10,
    } = req.query;

    const where = { userId: req.user.id };

    // Search query in sourceCode or aiReview
    if (search && search.trim() !== '') {
      where.OR = [
        { sourceCode: { contains: search } },
        { aiReview: { contains: search } },
      ];
    }

    // Filter by language
    if (language && language !== 'all') {
      where.language = language.toLowerCase();
    }

    // Sort order
    let orderBy = { createdAt: 'desc' }; // default newest
    if (sort === 'oldest') {
      orderBy = { createdAt: 'asc' };
    } else if (sort === 'highest-score') {
      orderBy = { score: 'desc' };
    } else if (sort === 'lowest-score') {
      orderBy = { score: 'asc' };
    }

    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 10;
    const skip = (pageNum - 1) * limitNum;

    const total = await prisma.review.count({ where });
    const reviews = await prisma.review.findMany({
      where,
      orderBy,
      skip,
      take: limitNum,
    });

    const formattedReviews = reviews.map((r) => ({
      ...r,
      _id: r.id,
    }));

    res.status(200).json({
      success: true,
      count: formattedReviews.length,
      total,
      pages: Math.ceil(total / limitNum),
      currentPage: pageNum,
      reviews: formattedReviews,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single review by ID
 * @route   GET /api/review/:id
 * @access  Private
 */
const getReviewById = async (req, res, next) => {
  try {
    const review = await prisma.review.findUnique({
      where: { id: req.params.id },
    });

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found',
      });
    }

    // Ensure review belongs to logged in user
    if (review.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this review',
      });
    }

    res.status(200).json({
      success: true,
      review: {
        ...review,
        _id: review.id,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a review
 * @route   DELETE /api/review/:id
 * @access  Private
 */
const deleteReview = async (req, res, next) => {
  try {
    const review = await prisma.review.findUnique({
      where: { id: req.params.id },
    });

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found',
      });
    }

    // Ensure review belongs to logged in user
    if (review.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this review',
      });
    }

    await prisma.review.delete({
      where: { id: req.params.id },
    });

    res.status(200).json({
      success: true,
      message: 'Review deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createReview,
  getReviewHistory,
  getReviewById,
  deleteReview,
};
