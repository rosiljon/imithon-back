const express = require("express");
const router = express.Router();
const submissionController = require("../controller/submissionController");

/**
 * @swagger
 * tags:
 *   name: Submissions
 *   description: Submission management
 */

/**
 * @swagger
 * /api/submissions:
 *   post:
 *     summary: Create submission
 *     tags: [Submissions]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - assignment_id
 *               - student_id
 *               - submitted_at
 *             properties:
 *               assignment_id:
 *                 type: integer
 *               student_id:
 *                 type: integer
 *               submitted_at:
 *                 type: string
 *                 format: date-time
 *               file_url:
 *                 type: string
 *               score:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Submission created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post("/submissions", submissionController.createSubmission);

/**
 * @swagger
 * /api/submissions:
 *   get:
 *     summary: Get all submissions
 *     tags: [Submissions]
 *     responses:
 *       200:
 *         description: List of submissions
 *       500:
 *         description: Server error
 */
router.get("/submissions", submissionController.getSubmissions);

/**
 * @swagger
 * /api/submissions/search:
 *   get:
 *     summary: Search submissions
 *     tags: [Submissions]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Submissions found
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/submissions/search", submissionController.searchSubmissions);

/**
 * @swagger
 * /api/submissions/{id}:
 *   get:
 *     summary: Get submission by ID
 *     tags: [Submissions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Submission found
 *       404:
 *         description: Submission not found
 *       500:
 *         description: Server error
 */
router.get("/submissions/:id", submissionController.getSubmissionById);

/**
 * @swagger
 * /api/submissions/{id}:
 *   put:
 *     summary: Update submission
 *     tags: [Submissions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - assignment_id
 *               - student_id
 *               - submitted_at
 *             properties:
 *               assignment_id:
 *                 type: integer
 *               student_id:
 *                 type: integer
 *               submitted_at:
 *                 type: string
 *                 format: date-time
 *               file_url:
 *                 type: string
 *               score:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Submission updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Submission not found
 *       500:
 *         description: Server error
 */
router.put("/submissions/:id", submissionController.updateSubmission);

/**
 * @swagger
 * /api/submissions/{id}:
 *   delete:
 *     summary: Delete submission
 *     tags: [Submissions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Submission deleted
 *       404:
 *         description: Submission not found
 *       500:
 *         description: Server error
 */
router.delete("/submissions/:id", submissionController.deleteSubmission);

module.exports = router;