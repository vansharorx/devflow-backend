const express = require("express");
const router = express.Router();

const authenticate = require("../../middleware/authMiddleware");
const authorizeRoles = require("../../middleware/roleMiddleware");
const upload = require("../../middleware/uploadMiddleware");

const { body } = require("express-validator");
const validate = require("../../middleware/validationMiddleware");
const {
    authorizeIssueProjectMember,
} = require("../../middleware/projectMemberMiddleware");
const issueController = require("../../controllers/issueController");

const {
    getIssues,
    getIssueById,
    createIssue,
    assignIssue,
    updateIssueStatus,
    getIssueHistory,
    getDetailedIssues,
    getFilteredIssues,
    searchIssues,
    deleteIssue,
} = issueController;

router.get("/search", authenticate, searchIssues);

router.get("/filter", authenticate, getFilteredIssues);

router.get("/", authenticate, getIssues);

router.get("/detailed", authenticate, getDetailedIssues);

router.get(
    "/:id/history",
    authenticate,
    authorizeIssueProjectMember,
    getIssueHistory
);

router.get("/:id", authenticate, getIssueById);

router.post(
    "/",
    authenticate,
    authorizeRoles("ADMIN", "MANAGER"),
    upload.single("attachment"),
    [
        body("title").notEmpty().withMessage("Title required"),
        body("projectId").notEmpty().withMessage("Project ID required"),
    ],
    validate,
    createIssue
);

router.put(
    "/:id/status",
    authenticate,
    authorizeRoles("ADMIN", "MANAGER"),
    authorizeIssueProjectMember,
    [body("status").isIn(["OPEN", "IN_PROGRESS", "CLOSED"]).withMessage("Invalid issue status")],
    validate,
    updateIssueStatus
);

router.put(
    "/:id/assign",
    authenticate,
    authorizeRoles("ADMIN", "MANAGER"),
    authorizeIssueProjectMember,
    assignIssue
);

router.delete(
    "/:id",
    authenticate,
    authorizeRoles("ADMIN", "MANAGER"),
    authorizeIssueProjectMember,
    deleteIssue
);

module.exports = router;