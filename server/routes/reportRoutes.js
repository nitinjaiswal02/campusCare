const express = require("express");
const { authenticateUser, authorizeRoles } = require("../middleware/auth");
const { ROLES } = require("../config/constants");
const ctrl = require("../controllers/reportController");

const router = express.Router();
router.use(authenticateUser);

router.get("/dashboard", ctrl.dashboardStats);
router.get("/category", authorizeRoles(ROLES.ADMIN), ctrl.byCategory);
router.get("/status", authorizeRoles(ROLES.ADMIN), ctrl.byStatus);
router.get("/priority", authorizeRoles(ROLES.ADMIN), ctrl.byPriority);
router.get("/department", authorizeRoles(ROLES.ADMIN), ctrl.byDepartment);

module.exports = router;
