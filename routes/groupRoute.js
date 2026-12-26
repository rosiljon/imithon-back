const express = require("express");
const router = express.Router();
const groupController = require("../controller/groupController");

/**
 * @swagger
 * tags:
 *   name: Groups
 *   description: Group management
 */

/**
 * @swagger
 * /api/groups:
 *   post:
 *     summary: Create a group
 *     tags: [Groups]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - program_id
 *               - name
 *               - start_year
 *               - language
 *             properties:
 *               program_id:
 *                 type: integer
 *               curator_id:
 *                 type: integer
 *                 nullable: true
 *               name:
 *                 type: string
 *               start_year:
 *                 type: integer
 *               language:
 *                 type: string
 *     responses:
 *       201:
 *         description: Group created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post("/groups", groupController.createGroup);

/**
 * @swagger
 * /api/groups:
 *   get:
 *     summary: Get all groups
 *     tags: [Groups]
 *     responses:
 *       200:
 *         description: List of groups
 *       500:
 *         description: Server error
 */
router.get("/groups", groupController.getGroups);

/**
 * @swagger
 * /api/groups/search:
 *   get:
 *     summary: Search groups
 *     tags: [Groups]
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
router.get("/groups/search", groupController.searchGroups);

/**
 * @swagger
 * /api/groups/{id}:
 *   get:
 *     summary: Get group by ID
 *     tags: [Groups]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Group found
 *       404:
 *         description: Group not found
 *       500:
 *         description: Server error
 */
router.get("/groups/:id", groupController.getGroupById);

/**
 * @swagger
 * /api/groups/{id}:
 *   put:
 *     summary: Update group
 *     tags: [Groups]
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
 *               - program_id
 *               - name
 *               - start_year
 *               - language
 *             properties:
 *               program_id:
 *                 type: integer
 *               curator_id:
 *                 type: integer
 *                 nullable: true
 *               name:
 *                 type: string
 *               start_year:
 *                 type: integer
 *               language:
 *                 type: string
 *     responses:
 *       200:
 *         description: Group updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Group not found
 *       500:
 *         description: Server error
 */
router.put("/groups/:id", groupController.updateGroup);

/**
 * @swagger
 * /api/groups/{id}:
 *   delete:
 *     summary: Delete group
 *     tags: [Groups]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Group deleted
 *       404:
 *         description: Group not found
 *       500:
 *         description: Server error
 */
router.delete("/groups/:id", groupController.deleteGroup);

module.exports = router;