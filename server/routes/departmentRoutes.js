const express = require("express");
const { authenticateUser, authorizeRoles } = require("../middleware/auth");
const { ROLES } = require("../config/constants");
const ctrl = require("../controllers/departmentController");

const router = express.Router();
router.use(authenticateUser);

router.get("/", ctrl.getDepartments);
router.post("/", authorizeRoles(ROLES.ADMIN), ctrl.createDepartment);
router.put("/:id", authorizeRoles(ROLES.ADMIN), ctrl.updateDepartment);
router.delete("/:id", authorizeRoles(ROLES.ADMIN), ctrl.deleteDepartment);

module.exports = router;
