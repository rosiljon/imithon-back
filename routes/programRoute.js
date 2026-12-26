const express = require("express");
const router = express.Router();
const programController = require("../controller/programController");

/**
 * @swagger
 * tags:
 *   name: Programs
 *   description: Program management
 */

/**
 * @swagger
 * /api/programs:
 *   post:
 *     summary: Create a program
 *     tags: [Programs]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - department_id
 *               - name
 *               - degree_level
 *               - duration_years
 *               - yearly_fee
 *             properties:
 *               department_id:
 *                 type: integer
 *               name:
 *                 type: string
 *               degree_level:
 *                 type: string
 *               duration_years:
 *                 type: integer
 *               yearly_fee:
 *                 type: number
 *     responses:
 *       201:
 *         description: Program created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post("/programs", programController.createProgram);

/**
 * @swagger
 * /api/programs:
 *   get:
 *     summary: Get all programs
 *     tags: [Programs]
 *     responses:
 *       200:
 *         description: List of programs
 */
router.get("/programs", programController.getPrograms);

/**
 * @swagger
 * /api/programs/search:
 *   get:
 *     summary: Search programs
 *     tags: [Programs]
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
 */
router.get("/programs/search", programController.searchPrograms);

/**
 * @swagger
 * /api/programs/{id}:
 *   get:
 *     summary: Get program by ID
 *     tags: [Programs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Program found
 *       404:
 *         description: Program not found
 */
router.get("/programs/:id", programController.getProgramById);

/**
 * @swagger
 * /api/programs/{id}:
 *   put:
 *     summary: Update program
 *     tags: [Programs]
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
 *               department_id:
 *                 type: integer
 *               name:
 *                 type: string
 *               degree_level:
 *                 type: string
 *               duration_years:
 *                 type: integer
 *               yearly_fee:
 *                 type: number
 *     responses:
 *       200:
 *         description: Program updated
 *       404:
 *         description: Program not found
 */
router.put("/programs/:id", programController.updateProgram);

/**
 * @swagger
 * /api/programs/{id}:
 *   delete:
 *     summary: Delete program
 *     tags: [Programs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Program deleted
 *       404:
 *         description: Program not found
 */
router.delete("/programs/:id", programController.deleteProgram);

module.exports = router;