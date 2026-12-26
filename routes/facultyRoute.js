const express = require("express");
const router = express.Router();
const facultyController = require("../controller/facultyController");

/**
 * @swagger
 * tags:
 *   name: Faculties
 *   description: Faculty management
 */

/**
 * @swagger
 * /api/faculties:
 *   post:
 *     tags: [Faculties]
 *     summary: Create a faculty
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, dean_name, phone_number]
 *             properties:
 *               name:
 *                 type: string
 *               dean_name:
 *                 type: string
 *               phone_number:
 *                 type: string
 *               founded_year:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Faculty created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.post("/faculties", facultyController.createFaculty);

/**
 * @swagger
 * /api/faculties:
 *   get:
 *     tags: [Faculties]
 *     summary: Get all faculties
 *     responses:
 *       200:
 *         description: List of faculties
 */
router.get("/faculties", facultyController.getFaculties);

/**
 * @swagger
 * /api/faculties/search:
 *   get:
 *     tags: [Faculties]
 *     summary: Search faculties
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Matching faculties
 */
router.get("/faculties/search", facultyController.searchFaculties);

/**
 * @swagger
 * /api/faculties/{id}:
 *   get:
 *     tags: [Faculties]
 *     summary: Get a faculty by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Faculty details
 *       404:
 *         description: Faculty not found
 */
router.get("/faculties/:id", facultyController.getFacultyById);

/**
 * @swagger
 * /api/faculties/{id}:
 *   put:
 *     tags: [Faculties]
 *     summary: Update a faculty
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
 *               name:
 *                 type: string
 *               dean_name:
 *                 type: string
 *               phone_number:
 *                 type: string
 *               founded_year:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Faculty updated
 *       404:
 *         description: Faculty not found
 */
router.put("/faculties/:id", facultyController.updateFaculty);

/**
 * @swagger
 * /api/faculties/{id}:
 *   delete:
 *     tags: [Faculties]
 *     summary: Delete a faculty
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Faculty deleted
 *       404:
 *         description: Faculty not found
 */
router.delete("/faculties/:id", facultyController.deleteFaculty);

module.exports = router;