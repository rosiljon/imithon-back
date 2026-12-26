const express = require("express");
const router = express.Router();
const studentScholarshipController = require("../controller/studentScholarshipController");

/**
 * @swagger
 * tags:
 *   name: StudentScholarships
 *   description: Student scholarship management
 */

/**
 * @swagger
 * /api/student-scholarships:
 *   post:
 *     summary: Create a student scholarship
 *     tags: [StudentScholarships]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - student_id
 *               - scholarship_id
 *               - semester_id
 *               - awarded_at
 *             properties:
 *               student_id:
 *                 type: integer
 *               scholarship_id:
 *                 type: integer
 *               semester_id:
 *                 type: integer
 *               awarded_at:
 *                 type: string
 *                 format: date
 *     responses:
 *       201:
 *         description: Student scholarship created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post("/student-scholarships", studentScholarshipController.createStudentScholarship);

/**
 * @swagger
 * /api/student-scholarships:
 *   get:
 *     summary: Get all student scholarships
 *     tags: [StudentScholarships]
 *     responses:
 *       200:
 *         description: List of student scholarships
 *       500:
 *         description: Server error
 */
router.get("/student-scholarships", studentScholarshipController.getStudentScholarships);

/**
 * @swagger
 * /api/student-scholarships/search:
 *   get:
 *     summary: Search student scholarships
 *     tags: [StudentScholarships]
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
router.get("/student-scholarships/search", studentScholarshipController.searchStudentScholarships);

/**
 * @swagger
 * /api/student-scholarships/{id}:
 *   get:
 *     summary: Get student scholarship by ID
 *     tags: [StudentScholarships]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Student scholarship found
 *       404:
 *         description: Student scholarship not found
 *       500:
 *         description: Server error
 */
router.get("/student-scholarships/:id", studentScholarshipController.getStudentScholarshipById);

/**
 * @swagger
 * /api/student-scholarships/{id}:
 *   put:
 *     summary: Update student scholarship
 *     tags: [StudentScholarships]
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
 *               - scholarship_id
 *               - semester_id
 *               - awarded_at
 *             properties:
 *               student_id:
 *                 type: integer
 *               scholarship_id:
 *                 type: integer
 *               semester_id:
 *                 type: integer
 *               awarded_at:
 *                 type: string
 *                 format: date
 *     responses:
 *       200:
 *         description: Student scholarship updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Student scholarship not found
 *       500:
 *         description: Server error
 */
router.put("/student-scholarships/:id", studentScholarshipController.updateStudentScholarship);

/**
 * @swagger
 * /api/student-scholarships/{id}:
 *   delete:
 *     summary: Delete student scholarship
 *     tags: [StudentScholarships]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Student scholarship deleted
 *       404:
 *         description: Student scholarship not found
 *       500:
 *         description: Server error
 */
router.delete("/student-scholarships/:id", studentScholarshipController.deleteStudentScholarship);

module.exports = router;