const express = require("express");
const router = express.Router();
const enrollmentController = require("../controller/enrollmentController");

/**
 * @swagger
 * tags:
 *   name: Enrollments
 *   description: Enrollment management
 */

/**
 * @swagger
 * /api/enrollments:
 *   post:
 *     summary: Create enrollment
 *     tags: [Enrollments]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - student_id
 *               - offering_id
 *               - enrolled_at
 *             properties:
 *               student_id:
 *                 type: integer
 *               offering_id:
 *                 type: integer
 *               enrolled_at:
 *                 type: string
 *                 format: date-time
 *               final_grade:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Enrollment created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post("/enrollments", enrollmentController.createEnrollment);

/**
 * @swagger
 * /api/enrollments:
 *   get:
 *     summary: Get all enrollments
 *     tags: [Enrollments]
 *     responses:
 *       200:
 *         description: List of enrollments
 *       500:
 *         description: Server error
 */
router.get("/enrollments", enrollmentController.getEnrollments);

/**
 * @swagger
 * /api/enrollments/search:
 *   get:
 *     summary: Search enrollments
 *     tags: [Enrollments]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Enrollments found
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/enrollments/search", enrollmentController.searchEnrollments);

/**
 * @swagger
 * /api/enrollments/{id}:
 *   get:
 *     summary: Get enrollment by ID
 *     tags: [Enrollments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Enrollment found
 *       404:
 *         description: Enrollment not found
 *       500:
 *         description: Server error
 */
router.get("/enrollments/:id", enrollmentController.getEnrollmentById);

/**
 * @swagger
 * /api/enrollments/{id}:
 *   put:
 *     summary: Update enrollment
 *     tags: [Enrollments]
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
 *               - student_id
 *               - offering_id
 *               - enrolled_at
 *             properties:
 *               student_id:
 *                 type: integer
 *               offering_id:
 *                 type: integer
 *               enrolled_at:
 *                 type: string
 *                 format: date-time
 *               final_grade:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Enrollment updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Enrollment not found
 *       500:
 *         description: Server error
 */
router.put("/enrollments/:id", enrollmentController.updateEnrollment);

/**
 * @swagger
 * /api/enrollments/{id}:
 *   delete:
 *     summary: Delete enrollment
 *     tags: [Enrollments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Enrollment deleted
 *       404:
 *         description: Enrollment not found
 *       500:
 *         description: Server error
 */
router.delete("/enrollments/:id", enrollmentController.deleteEnrollment);

module.exports = router;