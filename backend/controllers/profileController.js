const prisma = require('../config/prisma');
const bcrypt = require('bcryptjs');

/**
 * @desc    Get user profile statistics & dashboard analytics
 * @route   GET /api/profile
 * @access  Private
 */
const getProfileStats = async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id }
    });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // Date range calculations
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    // Run parallel metrics queries
    const [
      totalReviews,
      reviewsThisMonth,
      reviewsThisWeek,
      scoreAggregation,
      langGroup,
      recentReviewsLangs
    ] = await Promise.all([
      prisma.review.count({
        where: { userId: req.user.id }
      }),
      prisma.review.count({
        where: {
          userId: req.user.id,
          createdAt: { gte: startOfMonth },
        }
      }),
      prisma.review.count({
        where: {
          userId: req.user.id,
          createdAt: { gte: oneWeekAgo },
        }
      }),
      prisma.review.aggregate({
        where: { userId: req.user.id },
        _avg: { score: true },
        _max: { score: true },
        _min: { score: true }
      }),
      prisma.review.groupBy({
        by: ['language'],
        where: { userId: req.user.id },
        _count: {
          language: true,
        },
        orderBy: {
          _count: {
            language: 'desc',
          },
        },
        take: 1,
      }),
      prisma.review.findMany({
        where: { userId: req.user.id },
        select: { language: true },
        orderBy: { createdAt: 'desc' },
        distinct: ['language'],
        take: 5,
      })
    ]);

    const rawAvgScore = scoreAggregation._avg.score || 0;
    const averageScore = parseFloat(rawAvgScore.toFixed(1));
    const highestScore = scoreAggregation._max.score !== null ? parseFloat(scoreAggregation._max.score.toFixed(1)) : 0;
    const lowestScore = scoreAggregation._min.score !== null ? parseFloat(scoreAggregation._min.score.toFixed(1)) : 0;

    const favouriteLanguage = langGroup.length > 0 ? langGroup[0].language : 'none';
    const recentlyReviewedLanguages = recentReviewsLangs.map((r) => r.language);

    res.status(200).json({
      success: true,
      profile: {
        id: user.id,
        _id: user.id,
        name: user.name,
        email: user.email,
        theme: user.theme,
        accentColor: user.accentColor,
        autoSave: user.autoSave,
        avatarUrl: user.avatarUrl,
        createdAt: user.createdAt,
        totalReviews,
        reviewsThisMonth,
        reviewsThisWeek,
        averageScore,
        highestScore,
        lowestScore,
        favouriteLanguage,
        recentlyReviewedLanguages,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update user profile details (Name, Password, Profile Picture)
 * @route   PUT /api/profile/update
 * @access  Private
 */
const updateProfile = async (req, res, next) => {
  try {
    const { name, password, currentPassword, avatarUrl } = req.body;
    const updateData = {};

    if (name) updateData.name = name;
    if (avatarUrl !== undefined) updateData.avatarUrl = avatarUrl;

    if (password && password.trim() !== '') {
      if (password.length < 8) {
        return res.status(400).json({
          success: false,
          message: 'New password must be at least 8 characters long',
        });
      }

      // Load user to check current password
      const currentUser = await prisma.user.findUnique({
        where: { id: req.user.id }
      });

      if (!currentPassword) {
        return res.status(400).json({
          success: false,
          message: 'Current password is required to change password',
        });
      }

      const isMatch = await bcrypt.compare(currentPassword, currentUser.hashedPassword);
      if (!isMatch) {
        return res.status(400).json({
          success: false,
          message: 'Incorrect current password',
        });
      }

      const salt = await bcrypt.genSalt(10);
      updateData.hashedPassword = await bcrypt.hash(password, salt);
    }

    const updatedUser = await prisma.user.update({
      where: { id: req.user.id },
      data: updateData,
    });

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        id: updatedUser.id,
        _id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email,
        theme: updatedUser.theme,
        accentColor: updatedUser.accentColor,
        autoSave: updatedUser.autoSave,
        avatarUrl: updatedUser.avatarUrl,
        createdAt: updatedUser.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update user settings preferences (Theme, Accent Color, Auto Save)
 * @route   PUT /api/profile/settings
 * @access  Private
 */
const updateSettings = async (req, res, next) => {
  try {
    const { theme, accentColor, autoSave } = req.body;
    const updateData = {};

    if (theme) updateData.theme = theme;
    if (accentColor) updateData.accentColor = accentColor;
    if (autoSave !== undefined) updateData.autoSave = autoSave;

    const updatedUser = await prisma.user.update({
      where: { id: req.user.id },
      data: updateData,
    });

    res.status(200).json({
      success: true,
      message: 'Settings updated successfully',
      user: {
        id: updatedUser.id,
        _id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email,
        theme: updatedUser.theme,
        accentColor: updatedUser.accentColor,
        autoSave: updatedUser.autoSave,
        avatarUrl: updatedUser.avatarUrl,
        createdAt: updatedUser.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Clear all review history for the user
 * @route   DELETE /api/profile/clear-history
 * @access  Private
 */
const clearReviewHistory = async (req, res, next) => {
  try {
    await prisma.review.deleteMany({
      where: { userId: req.user.id },
    });

    res.status(200).json({
      success: true,
      message: 'Review history cleared successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Export all reviews as a JSON dump
 * @route   GET /api/profile/export
 * @access  Private
 */
const exportReviews = async (req, res, next) => {
  try {
    const reviews = await prisma.review.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'desc' },
    });

    res.status(200).json({
      success: true,
      reviews,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete user account and all reviews (cascading)
 * @route   DELETE /api/profile/delete-account
 * @access  Private
 */
const deleteAccount = async (req, res, next) => {
  try {
    // Review cascade is handled automatically by prisma relation onDelete: Cascade
    await prisma.user.delete({
      where: { id: req.user.id },
    });

    res.status(200).json({
      success: true,
      message: 'Account deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProfileStats,
  updateProfile,
  updateSettings,
  clearReviewHistory,
  exportReviews,
  deleteAccount,
};
