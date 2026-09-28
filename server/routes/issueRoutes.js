const express = require("express");
const { authenticateUser, authorizeRoles } = require("../middleware/auth");
const upload = require("../middleware/upload");
const { ROLES } = require("../config/constants");
const ctrl = require("../controllers/issueController");

const router = express.Router();

router.use(authenticateUser);

router.post("/", authorizeRoles(ROLES.STUDENT, ROLES.STAFF), upload.single("image"), ctrl.createIssue);
router.get("/", ctrl.getIssues);
router.get("/:id", ctrl.getIssueById);
router.put("/:id", authorizeRoles(ROLES.ADMIN), ctrl.updateIssue);

router.put("/:id/start", authorizeRoles(ROLES.STAFF), ctrl.startWorking);
router.post("/:id/work-notes", authorizeRoles(ROLES.STAFF), ctrl.addWorkNote);
router.put("/:id/resolve", authorizeRoles(ROLES.STAFF), ctrl.resolveIssue);
router.put("/:id/reassign", authorizeRoles(ROLES.ADMIN), ctrl.reassignIssue);

router.post("/:id/feedback", authorizeRoles(ROLES.STUDENT, ROLES.STAFF), ctrl.submitFeedback);

module.exports = router;
