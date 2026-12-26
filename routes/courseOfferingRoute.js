const express = require("express");
const router = express.Router();

const {
    createCourseOffering,
    getCourseOfferings,
    getCourseOfferingById,
    updateCourseOffering,
    deleteCourseOffering,
    searchCourseOfferings
} = require("../controller/courseOfferingController");

/**
 * @swagger
 * tags:
 *   name: CourseOfferings
 *   description: CourseOfferings management
 */

/**
 * @swagger
 * /api/course-offerings:
 *   post:
 *     summary: Create course offering
 *     tags: [CourseOfferings]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - course_id
 *               - semester_id
 *               - teacher_id
 *               - max_students
 *             properties:
 *               course_id:
 *                 type: integer
 *               semester_id:
 *                 type: integer
 *               teacher_id:
 *                 type: integer
 *               max_students:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Course offering created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post("/course-offerings", createCourseOffering);

/**
 * @swagger
 * /api/course-offerings:
 *   get:
 *     summary: Get all course offerings
 *     tags: [CourseOfferings]
 *     responses:
 *       200:
 *         description: List of course offerings
 *       500:
 *         description: Server error
 */
router.get("/course-offerings", getCourseOfferings);

/**
 * @swagger
 * /api/course-offerings/search:
 *   get:
 *     summary: Search course offerings
 *     tags: [CourseOfferings]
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
router.get("/course-offerings/search", searchCourseOfferings);

/**
 * @swagger
 * /api/course-offerings/{id}:
 *   get:
 *     summary: Get course offering by ID
 *     tags: [CourseOfferings]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Course offering found
 *       404:
 *         description: Course offering not found
 *       500:
 *         description: Server error
 */
router.get("/course-offerings/:id", getCourseOfferingById);

/**
 * @swagger
 * /api/course-offerings/{id}:
 *   put:
 *     summary: Update course offering
 *     tags: [CourseOfferings]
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
 *               - semester_id
 *               - teacher_id
 *               - max_students
 *             properties:
 *               course_id:
 *                 type: integer
 *               semester_id:
 *                 type: integer
 *               teacher_id:
 *                 type: integer
 *               max_students:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Course offering updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Course offering not found
 *       500:
 *         description: Server error
 */
router.put("/course-offerings/:id", updateCourseOffering);

/**
 * @swagger
 * /api/course-offerings/{id}:
 *   delete:
 *     summary: Delete course offering
 *     tags: [CourseOfferings]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Course offering deleted
 *       404:
 *         description: Course offering not found
 *       500:
 *         description: Server error
 */
router.delete("/course-offerings/:id", deleteCourseOffering);

module.exports = router;