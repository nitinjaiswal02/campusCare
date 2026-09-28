const express = require("express");
const { authenticateUser } = require("../middleware/auth");
const ctrl = require("../controllers/notificationController");

const router = express.Router();
router.use(authenticateUser);

router.get("/", ctrl.getNotifications);
router.put("/read-all", ctrl.markAllAsRead);
router.put("/:id/read", ctrl.markAsRead);

module.exports = router;
