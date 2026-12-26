const express = require("express");
const router = express.Router();
const lessonController = require("../controller/lessonController");

/**
 * @swagger
 * tags:
 *   name: Lessons
 *   description: Lesson management
 */

/**
 * @swagger
 * /api/lessons:
 *   post:
 *     summary: Create lesson
 *     tags: [Lessons]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - offering_id
 *               - room_id
 *               - lesson_date
 *               - topic
 *               - lesson_type
 *             properties:
 *               offering_id:
 *                 type: integer
 *               room_id:
 *                 type: integer
 *               lesson_date:
 *                 type: string
 *                 format: date
 *               topic:
 *                 type: string
 *               lesson_type:
 *                 type: string
 *     responses:
 *       201:
 *         description: Lesson created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post("/lessons", lessonController.createLesson);

/**
 * @swagger
 * /api/lessons:
 *   get:
 *     summary: Get all lessons
 *     tags: [Lessons]
 *     responses:
 *       200:
 *         description: List of lessons
 *       500:
 *         description: Server error
 */
router.get("/lessons", lessonController.getLessons);

/**
 * @swagger
 * /api/lessons/search:
 *   get:
 *     summary: Search lessons
 *     tags: [Lessons]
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
router.get("/lessons/search", lessonController.searchLessons);

/**
 * @swagger
 * /api/lessons/{id}:
 *   get:
 *     summary: Get lesson by ID
 *     tags: [Lessons]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Lesson found
 *       404:
 *         description: Lesson not found
 *       500:
 *         description: Server error
 */
router.get("/lessons/:id", lessonController.getLessonById);

/**
 * @swagger
 * /api/lessons/{id}:
 *   put:
 *     summary: Update lesson
 *     tags: [Lessons]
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
 *               - lesson_date
 *               - topic
 *               - lesson_type
 *             properties:
 *               offering_id:
 *                 type: integer
 *               room_id:
 *                 type: integer
 *               lesson_date:
 *                 type: string
 *                 format: date
 *               topic:
 *                 type: string
 *               lesson_type:
 *                 type: string
 *     responses:
 *       200:
 *         description: Lesson updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Lesson not found
 *       500:
 *         description: Server error
 */
router.put("/lessons/:id", lessonController.updateLesson);

/**
 * @swagger
 * /api/lessons/{id}:
 *   delete:
 *     summary: Delete lesson
 *     tags: [Lessons]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Lesson deleted
 *       404:
 *         description: Lesson not found
 *       500:
 *         description: Server error
 */
router.delete("/lessons/:id", lessonController.deleteLesson);

module.exports = router;