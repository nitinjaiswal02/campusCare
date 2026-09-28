const express = require("express");
const { authenticateUser, authorizeRoles } = require("../middleware/auth");
const { ROLES } = require("../config/constants");
const ctrl = require("../controllers/userController");

const router = express.Router();
router.use(authenticateUser, authorizeRoles(ROLES.ADMIN));

router.get("/", ctrl.getUsers);
router.post("/", ctrl.createUser);
router.get("/:id", ctrl.getUserById);
router.put("/:id", ctrl.updateUser);
router.delete("/:id", ctrl.deleteUser);

module.exports = router;
