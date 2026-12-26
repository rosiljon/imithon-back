const express = require("express");
const router = express.Router();
const scholarshipController = require("../controller/scholarshipController");

/**
 * @swagger
 * tags:
 *   name: Scholarships
 *   description: Scholarship management
 */

/**
 * @swagger
 * /api/scholarships:
 *   post:
 *     tags: [Scholarships]
 *     summary: Create a scholarship
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, monthly_amount, min_gpa]
 *             properties:
 *               name:
 *                 type: string
 *               monthly_amount:
 *                 type: number
 *               min_gpa:
 *                 type: number
 *     responses:
 *       201:
 *         description: Scholarship created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.post("/scholarships", scholarshipController.createScholarship);

/**
 * @swagger
 * /api/scholarships:
 *   get:
 *     tags: [Scholarships]
 *     summary: Get all scholarships
 *     responses:
 *       200:
 *         description: List of scholarships
 */
router.get("/scholarships", scholarshipController.getScholarships);

/**
 * @swagger
 * /api/scholarships/search:
 *   get:
 *     tags: [Scholarships]
 *     summary: Search scholarships
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Matching scholarships
 *       400:
 *         description: Search query is required
 */
router.get("/scholarships/search", scholarshipController.searchScholarships);

/**
 * @swagger
 * /api/scholarships/{id}:
 *   get:
 *     tags: [Scholarships]
 *     summary: Get a scholarship by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Scholarship details
 *       404:
 *         description: Scholarship not found
 */
router.get("/scholarships/:id", scholarshipController.getScholarshipById);

/**
 * @swagger
 * /api/scholarships/{id}:
 *   put:
 *     tags: [Scholarships]
 *     summary: Update a scholarship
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
 *               monthly_amount:
 *                 type: number
 *               min_gpa:
 *                 type: number
 *     responses:
 *       200:
 *         description: Scholarship updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Scholarship not found
 *       500:
 *         description: Server error
 */
router.put("/scholarships/:id", scholarshipController.updateScholarship);

/**
 * @swagger
 * /api/scholarships/{id}:
 *   delete:
 *     tags: [Scholarships]
 *     summary: Delete a scholarship
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Scholarship deleted
 *       404:
 *         description: Scholarship not found
 *       500:
 *         description: Server error
 */
router.delete("/scholarships/:id", scholarshipController.deleteScholarship);

module.exports = router;