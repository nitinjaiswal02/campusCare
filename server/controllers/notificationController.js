const Notification = require("../models/Notification");
const AppError = require("../utils/AppError");
const { catchAsync } = require("../middleware/errorHandler");

const getNotifications = catchAsync(async (req, res) => {
  const notifications = await Notification.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .limit(50);
  const unreadCount = await Notification.countDocuments({ user: req.user._id, isRead: false });

  res.status(200).json({ success: true, data: notifications, unreadCount });
});

const markAsRead = catchAsync(async (req, res, next) => {
  const notification = await Notification.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { isRead: true },
    { new: true }
  );
  if (!notification) return next(new AppError("Notification not found.", 404));
  res.status(200).json({ success: true, data: notification });
});

const markAllAsRead = catchAsync(async (req, res) => {
  await Notification.updateMany({ user: req.user._id, isRead: false }, { isRead: true });
  res.status(200).json({ success: true, message: "All notifications marked as read." });
});

module.exports = { getNotifications, markAsRead, markAllAsRead };
