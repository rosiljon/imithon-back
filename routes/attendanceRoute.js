const express = require("express");
const router = express.Router();
const attendanceController = require("../controller/attendanceController");

/**
 * @swagger
 * tags:
 *   name: Attendance
 *   description: Attendance management
 */

/**
 * @swagger
 * /api/attendances:
 *   post:
 *     summary: Create attendance
 *     tags: [Attendance]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - lesson_id
 *               - student_id
 *               - is_present
 *             properties:
 *               lesson_id:
 *                 type: integer
 *               student_id:
 *                 type: integer
 *               is_present:
 *                 type: boolean
 *               reason:
 *                 type: string
 *     responses:
 *       201:
 *         description: Attendance created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post("/attendances", attendanceController.createAttendance);

/**
 * @swagger
 * /api/attendances:
 *   get:
 *     summary: Get all attendances
 *     tags: [Attendance]
 *     responses:
 *       200:
 *         description: List of attendances
 *       500:
 *         description: Server error
 */
router.get("/attendances", attendanceController.getAttendances);

/**
 * @swagger
 * /api/attendances/search:
 *   get:
 *     summary: Search attendances
 *     tags: [Attendance]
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
router.get("/attendances/search", attendanceController.searchAttendances);

/**
 * @swagger
 * /api/attendances/{id}:
 *   get:
 *     summary: Get attendance by ID
 *     tags: [Attendance]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Attendance found
 *       404:
 *         description: Attendance not found
 *       500:
 *         description: Server error
 */
router.get("/attendances/:id", attendanceController.getAttendanceById);

/**
 * @swagger
 * /api/attendances/{id}:
 *   put:
 *     summary: Update attendance
 *     tags: [Attendance]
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
 *               - lesson_id
 *               - student_id
 *               - is_present
 *             properties:
 *               lesson_id:
 *                 type: integer
 *               student_id:
 *                 type: integer
 *               is_present:
 *                 type: boolean
 *               reason:
 *                 type: string
 *     responses:
 *       200:
 *         description: Attendance updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Attendance not found
 *       500:
 *         description: Server error
 */
router.put("/attendances/:id", attendanceController.updateAttendance);

/**
 * @swagger
 * /api/attendances/{id}:
 *   delete:
 *     summary: Delete attendance
 *     tags: [Attendance]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Attendance deleted
 *       404:
 *         description: Attendance not found
 *       500:
 *         description: Server error
 */
router.delete("/attendances/:id", attendanceController.deleteAttendance);

module.exports = router;