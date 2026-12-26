
const express = require("express");
const router = express.Router();
const departmentController = require("../controller/departmentController");

/**
 * @swagger
 * tags:
 *   name: Departments
 *   description: Department management
 */

/**
 * @swagger
 * /api/departments:
 *   post:
 *     tags: [Departments]
 *     summary: Create a department for a faculty
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [faculty_id, name]
 *             properties:
 *               faculty_id:
 *                 type: integer
 *               name:
 *                 type: string
 *                 maxLength: 100
 *               phone_number:
 *                 type: string
 *                 maxLength: 20
 *     responses:
 *       201:
 *         description: Department created
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Faculty not found
 *       500:
 *         description: Server error
 */
router.post("/departments", departmentController.createDepartment);

/**
 * @swagger
 * /api/departments:
 *   get:
 *     tags: [Departments]
 *     summary: Get all departments with their faculties
 *     responses:
 *       200:
 *         description: List of departments
 */
router.get("/departments", departmentController.getDepartments);

/**
 * @swagger
 * /api/departments/search:
 *   get:
 *     tags: [Departments]
 *     summary: Search departments
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Matching departments
 */
router.get("/departments/search", departmentController.searchDepartments);

/**
 * @swagger
 * /api/departments/{id}:
 *   get:
 *     tags: [Departments]
 *     summary: Get a department by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Department details
 *       404:
 *         description: Department not found
 */
router.get("/departments/:id", departmentController.getDepartmentById);

/**
 * @swagger
 * /api/departments/{id}:
 *   put:
 *     tags: [Departments]
 *     summary: Update a department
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
 *             properties:
 *               faculty_id:
 *                 type: integer
 *               name:
 *                 type: string
 *                 maxLength: 100
 *               phone_number:
 *                 type: string
 *                 maxLength: 20
 *     responses:
 *       200:
 *         description: Department updated
 *       404:
 *         description: Department or Faculty not found
 */
router.put("/departments/:id", departmentController.updateDepartment);

/**
 * @swagger
 * /api/departments/{id}:
 *   delete:
 *     tags: [Departments]
 *     summary: Delete a department
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Department deleted
 *       404:
 *         description: Department not found
 */
router.delete("/departments/:id", departmentController.deleteDepartment);

module.exports = router;
