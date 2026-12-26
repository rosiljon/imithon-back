const express = require("express");
const router = express.Router();
const examController = require("../controller/examController");

/**
 * @swagger
 * tags:
 *   name: Exams
 *   description: Exam management
 */

/**
 * @swagger
 * /api/exams:
 *   post:
 *     summary: Create exam
 *     tags: [Exams]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - offering_id
 *               - room_id
 *               - exam_type
 *               - exam_date
 *               - max_score
 *             properties:
 *               offering_id:
 *                 type: integer
 *               room_id:
 *                 type: integer
 *               exam_type:
 *                 type: string
 *               exam_date:
 *                 type: string
 *                 format: date-time
 *               max_score:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Exam created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post("/exams", examController.createExam);

/**
 * @swagger
 * /api/exams:
 *   get:
 *     summary: Get all exams
 *     tags: [Exams]
 *     responses:
 *       200:
 *         description: List of exams
 *       500:
 *         description: Server error
 */
router.get("/exams", examController.getExams);

/**
 * @swagger
 * /api/exams/search:
 *   get:
 *     summary: Search exams
 *     tags: [Exams]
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
router.get("/exams/search", examController.searchExams);

/**
 * @swagger
 * /api/exams/{id}:
 *   get:
 *     summary: Get exam by ID
 *     tags: [Exams]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Exam found
 *       404:
 *         description: Exam not found
 *       500:
 *         description: Server error
 */
router.get("/exams/:id", examController.getExamById);

/**
 * @swagger
 * /api/exams/{id}:
 *   put:
 *     summary: Update exam
 *     tags: [Exams]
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
 *               - room_id
 *               - exam_type
 *               - exam_date
 *               - max_score
 *             properties:
 *               offering_id:
 *                 type: integer
 *               room_id:
 *                 type: integer
 *               exam_type:
 *                 type: string
 *               exam_date:
 *                 type: string
 *                 format: date-time
 *               max_score:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Exam updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Exam not found
 *       500:
 *         description: Server error
 */
router.put("/exams/:id", examController.updateExam);

/**
 * @swagger
 * /api/exams/{id}:
 *   delete:
 *     summary: Delete exam
 *     tags: [Exams]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Exam deleted
 *       404:
 *         description: Exam not found
 *       500:
 *         description: Server error
 */
router.delete("/exams/:id", examController.deleteExam);

module.exports = router;