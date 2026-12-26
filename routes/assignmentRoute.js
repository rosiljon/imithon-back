const express = require("express");
const router = express.Router();
const assignmentController = require("../controller/assignmentController");

/**
 * @swagger
 * tags:
 *   name: Assignments
 *   description: Assignment management
 */

/**
 * @swagger
 * /api/assignments:
 *   post:
 *     summary: Create assignment
 *     tags: [Assignments]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - offering_id
 *               - title
 *               - deadline
 *               - max_score
 *             properties:
 *               offering_id:
 *                 type: integer
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               deadline:
 *                 type: string
 *                 format: date-time
 *               max_score:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Assignment created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post("/assignments", assignmentController.createAssignment);

/**
 * @swagger
 * /api/assignments:
 *   get:
 *     summary: Get all assignments
 *     tags: [Assignments]
 *     responses:
 *       200:
 *         description: List of assignments
 *       500:
 *         description: Server error
 */
router.get("/assignments", assignmentController.getAssignments);

/**
 * @swagger
 * /api/assignments/search:
 *   get:
 *     summary: Search assignments
 *     tags: [Assignments]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Search results
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/assignments/search", assignmentController.searchAssignments);

/**
 * @swagger
 * /api/assignments/{id}:
 *   get:
 *     summary: Get assignment by ID
 *     tags: [Assignments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Assignment found
 *       404:
 *         description: Assignment not found
 *       500:
 *         description: Server error
 */
router.get("/assignments/:id", assignmentController.getAssignmentById);

/**
 * @swagger
 * /api/assignments/{id}:
 *   put:
 *     summary: Update assignment
 *     tags: [Assignments]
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
 *               - offering_id
 *               - title
 *               - deadline
 *               - max_score
 *             properties:
 *               offering_id:
 *                 type: integer
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               deadline:
 *                 type: string
 *                 format: date-time
 *               max_score:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Assignment updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Assignment not found
 *       500:
 *         description: Server error
 */
router.put("/assignments/:id", assignmentController.updateAssignment);

/**
 * @swagger
 * /api/assignments/{id}:
 *   delete:
 *     summary: Delete assignment
 *     tags: [Assignments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Assignment deleted
 *       404:
 *         description: Assignment not found
 *       500:
 *         description: Server error
 */
router.delete("/assignments/:id", assignmentController.deleteAssignment);

module.exports = router;