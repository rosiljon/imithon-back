const express = require("express");
const router = express.Router();
const coursePrerequisiteController = require("../controller/coursePrerequisiteController");

/**
 * @swagger
 * tags:
 *   name: CoursePrerequisites
 *   description: CoursePrerequisites management
 */

/**
 * @swagger
 * /api/course-prerequisites:
 *   post:
 *     summary: Create a course prerequisite
 *     tags: [CoursePrerequisites]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - course_id
 *               - prerequisite_id
 *             properties:
 *               course_id:
 *                 type: integer
 *               prerequisite_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Course prerequisite created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post("/course-prerequisites", coursePrerequisiteController.createCoursePrerequisite);

/**
 * @swagger
 * /api/course-prerequisites:
 *   get:
 *     summary: Get all course prerequisites
 *     tags: [CoursePrerequisites]
 *     responses:
 *       200:
 *         description: List of course prerequisites
 *       500:
 *         description: Server error
 */
router.get("/course-prerequisites", coursePrerequisiteController.getCoursePrerequisites);

/**
 * @swagger
 * /api/course-prerequisites/search:
 *   get:
 *     summary: Search course prerequisites
 *     tags: [CoursePrerequisites]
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
router.get("/course-prerequisites/search", coursePrerequisiteController.searchCoursePrerequisites);

/**
 * @swagger
 * /api/course-prerequisites/{id}:
 *   get:
 *     summary: Get course prerequisite by ID
 *     tags: [CoursePrerequisites]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Course prerequisite found
 *       404:
 *         description: Course prerequisite not found
 *       500:
 *         description: Server error
 */
router.get("/course-prerequisites/:id", coursePrerequisiteController.getCoursePrerequisiteById);

/**
 * @swagger
 * /api/course-prerequisites/{id}:
 *   put:
 *     summary: Update course prerequisite
 *     tags: [CoursePrerequisites]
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
 *               - course_id
 *               - prerequisite_id
 *             properties:
 *               course_id:
 *                 type: integer
 *               prerequisite_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Course prerequisite updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Course prerequisite not found
 *       500:
 *         description: Server error
 */
router.put("/course-prerequisites/:id", coursePrerequisiteController.updateCoursePrerequisite);

/**
 * @swagger
 * /api/course-prerequisites/{id}:
 *   delete:
 *     summary: Delete course prerequisite
 *     tags: [CoursePrerequisites]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Course prerequisite deleted
 *       404:
 *         description: Course prerequisite not found
 *       500:
 *         description: Server error
 */
router.delete("/course-prerequisites/:id", coursePrerequisiteController.deleteCoursePrerequisite);

module.exports = router;