const express = require("express");
const router = express.Router();
const examResultController = require("../controller/examResultController");

/**
 * @swagger
 * tags:
 *   name: ExamResults
 *   description: Exam result management
 */

/**
 * @swagger
 * /api/exam-results:
 *   post:
 *     summary: Create exam result
 *     tags: [ExamResults]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - exam_id
 *               - student_id
 *               - score
 *               - is_retake
 *             properties:
 *               exam_id:
 *                 type: integer
 *               student_id:
 *                 type: integer
 *               score:
 *                 type: integer
 *               is_retake:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Exam result created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post("/exam-results", examResultController.createExamResult);

/**
 * @swagger
 * /api/exam-results:
 *   get:
 *     summary: Get all exam results
 *     tags: [ExamResults]
 *     responses:
 *       200:
 *         description: List of exam results
 *       500:
 *         description: Server error
 */
router.get("/exam-results", examResultController.getExamResults);

/**
 * @swagger
 * /api/exam-results/search:
 *   get:
 *     summary: Search exam results
 *     tags: [ExamResults]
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
router.get("/exam-results/search", examResultController.searchExamResults);

/**
 * @swagger
 * /api/exam-results/{id}:
 *   get:
 *     summary: Get exam result by ID
 *     tags: [ExamResults]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Exam result found
 *       404:
 *         description: Exam result not found
 *       500:
 *         description: Server error
 */
router.get("/exam-results/:id", examResultController.getExamResultById);

/**
 * @swagger
 * /api/exam-results/{id}:
 *   put:
 *     summary: Update exam result
 *     tags: [ExamResults]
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
 *               - exam_id
 *               - student_id
 *               - score
 *               - is_retake
 *             properties:
 *               exam_id:
 *                 type: integer
 *               student_id:
 *                 type: integer
 *               score:
 *                 type: integer
 *               is_retake:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Exam result updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Exam result not found
 *       500:
 *         description: Server error
 */
router.put("/exam-results/:id", examResultController.updateExamResult);

/**
 * @swagger
 * /api/exam-results/{id}:
 *   delete:
 *     summary: Delete exam result
 *     tags: [ExamResults]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Exam result deleted
 *       404:
 *         description: Exam result not found
 *       500:
 *         description: Server error
 */
router.delete("/exam-results/:id", examResultController.deleteExamResult);

module.exports = router;