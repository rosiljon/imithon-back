const express = require("express");
const router = express.Router();
const studentProfileController = require("../controller/studentProfileController");

/**
 * @swagger
 * tags:
 *   name: StudentProfiles
 *   description: Student profile management
 */

/**
 * @swagger
 * /api/student-profiles:
 *   post:
 *     summary: Create a student profile
 *     tags: [StudentProfiles]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - student_id
 *               - has_dormitory
 *             properties:
 *               student_id:
 *                 type: integer
 *               passport_series:
 *                 type: string
 *               home_address:
 *                 type: string
 *               city:
 *                 type: string
 *               has_dormitory:
 *                 type: boolean
 *               photo_url:
 *                 type: string
 *     responses:
 *       201:
 *         description: Student profile created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post("/student-profiles", studentProfileController.createStudentProfile);

/**
 * @swagger
 * /api/student-profiles:
 *   get:
 *     summary: Get all student profiles
 *     tags: [StudentProfiles]
 *     responses:
 *       200:
 *         description: List of student profiles
 *       500:
 *         description: Server error
 */
router.get("/student-profiles", studentProfileController.getStudentProfiles);

/**
 * @swagger
 * /api/student-profiles/search:
 *   get:
 *     summary: Search student profiles
 *     tags: [StudentProfiles]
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
router.get("/student-profiles/search", studentProfileController.searchStudentProfiles);

/**
 * @swagger
 * /api/student-profiles/{id}:
 *   get:
 *     summary: Get student profile by ID
 *     tags: [StudentProfiles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Student profile found
 *       404:
 *         description: Student profile not found
 *       500:
 *         description: Server error
 */
router.get("/student-profiles/:id", studentProfileController.getStudentProfileById);

/**
 * @swagger
 * /api/student-profiles/{id}:
 *   put:
 *     summary: Update student profile
 *     tags: [StudentProfiles]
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
 *               - has_dormitory
 *             properties:
 *               student_id:
 *                 type: integer
 *               passport_series:
 *                 type: string
 *               home_address:
 *                 type: string
 *               city:
 *                 type: string
 *               has_dormitory:
 *                 type: boolean
 *               photo_url:
 *                 type: string
 *     responses:
 *       200:
 *         description: Student profile updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Student profile not found
 *       500:
 *         description: Server error
 */
router.put("/student-profiles/:id", studentProfileController.updateStudentProfile);

/**
 * @swagger
 * /api/student-profiles/{id}:
 *   delete:
 *     summary: Delete student profile
 *     tags: [StudentProfiles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Student profile deleted
 *       404:
 *         description: Student profile not found
 *       500:
 *         description: Server error
 */
router.delete("/student-profiles/:id", studentProfileController.deleteStudentProfile);

module.exports = router;