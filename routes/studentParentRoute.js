const express = require("express");
const router = express.Router();
const studentParentController = require("../controller/studentParentController");

/**
 * @swagger
 * tags:
 *   name: StudentParents
 *   description: StudentParents management
 */

/**
 * @swagger
 * /api/student-parents:
 *   post:
 *     summary: Create a student parent
 *     tags: [StudentParents]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - student_id
 *               - parent_id
 *               - relation
 *             properties:
 *               student_id:
 *                 type: integer
 *               parent_id:
 *                 type: integer
 *               relation:
 *                 type: string
 *     responses:
 *       201:
 *         description: Student parent created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post("/student-parents", studentParentController.createStudentParent);

/**
 * @swagger
 * /api/student-parents:
 *   get:
 *     summary: Get all student parents
 *     tags: [StudentParents]
 *     responses:
 *       200:
 *         description: List of student parents
 *       500:
 *         description: Server error
 */
router.get("/student-parents", studentParentController.getStudentParents);

/**
 * @swagger
 * /api/student-parents/search:
 *   get:
 *     summary: Search student parents
 *     tags: [StudentParents]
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
router.get("/student-parents/search", studentParentController.searchStudentParents);

/**
 * @swagger
 * /api/student-parents/{id}:
 *   get:
 *     summary: Get student parent by ID
 *     tags: [StudentParents]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Student parent found
 *       404:
 *         description: Student parent not found
 *       500:
 *         description: Server error
 */
router.get("/student-parents/:id", studentParentController.getStudentParentById);

/**
 * @swagger
 * /api/student-parents/{id}:
 *   put:
 *     summary: Update student parent
 *     tags: [StudentParents]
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
 *               - parent_id
 *               - relation
 *             properties:
 *               student_id:
 *                 type: integer
 *               parent_id:
 *                 type: integer
 *               relation:
 *                 type: string
 *     responses:
 *       200:
 *         description: Student parent updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Student parent not found
 *       500:
 *         description: Server error
 */
router.put("/student-parents/:id", studentParentController.updateStudentParent);

/**
 * @swagger
 * /api/student-parents/{id}:
 *   delete:
 *     summary: Delete student parent
 *     tags: [StudentParents]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Student parent deleted
 *       404:
 *         description: Student parent not found
 *       500:
 *         description: Server error
 */
router.delete("/student-parents/:id", studentParentController.deleteStudentParent);

module.exports = router;