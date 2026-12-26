const express = require("express");
const router = express.Router();
const parentController = require("../controller/parentController");

/**
 * @swagger
 * tags:
 *   name: Parents
 *   description: Parent management
 */

/**
 * @swagger
 * /api/parents:
 *   post:
 *     tags: [Parents]
 *     summary: Create a parent
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [first_name, last_name, phone_number]
 *             properties:
 *               first_name:
 *                 type: string
 *               last_name:
 *                 type: string
 *               phone_number:
 *                 type: string
 *               workplace:
 *                 type: string
 *     responses:
 *       201:
 *         description: Parent created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.post("/parents", parentController.createParent);

/**
 * @swagger
 * /api/parents:
 *   get:
 *     tags: [Parents]
 *     summary: Get all parents
 *     responses:
 *       200:
 *         description: List of parents
 */
router.get("/parents", parentController.getParents);

/**
 * @swagger
 * /api/parents/search:
 *   get:
 *     tags: [Parents]
 *     summary: Search parents
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Matching parents
 *       400:
 *         description: Search query is required
 */
router.get("/parents/search", parentController.searchParents);

/**
 * @swagger
 * /api/parents/{id}:
 *   get:
 *     tags: [Parents]
 *     summary: Get a parent by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Parent details
 *       404:
 *         description: Parent not found
 */
router.get("/parents/:id", parentController.getParentById);

/**
 * @swagger
 * /api/parents/{id}:
 *   put:
 *     tags: [Parents]
 *     summary: Update a parent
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
 *               first_name:
 *                 type: string
 *               last_name:
 *                 type: string
 *               phone_number:
 *                 type: string
 *               workplace:
 *                 type: string
 *     responses:
 *       200:
 *         description: Parent updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Parent not found
 *       500:
 *         description: Server error
 */
router.put("/parents/:id", parentController.updateParent);

/**
 * @swagger
 * /api/parents/{id}:
 *   delete:
 *     tags: [Parents]
 *     summary: Delete a parent
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Parent deleted
 *       404:
 *         description: Parent not found
 *       500:
 *         description: Server error
 */
router.delete("/parents/:id", parentController.deleteParent);

module.exports = router;