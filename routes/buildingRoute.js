const express = require("express");
const router = express.Router();
const buildingController = require("../controller/buildingController");

/**
 * @swagger
 * tags:
 *   name: Buildings
 *   description: Building management
 */

/**
 * @swagger
 * /api/buildings:
 *   post:
 *     tags: [Buildings]
 *     summary: Create a building
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, address]
 *             properties:
 *               name:
 *                 type: string
 *               address:
 *                 type: string
 *               floors:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Building created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.post("/buildings", buildingController.createBuilding);

/**
 * @swagger
 * /api/buildings:
 *   get:
 *     tags: [Buildings]
 *     summary: Get all buildings
 *     responses:
 *       200:
 *         description: List of buildings
 */
router.get("/buildings", buildingController.getBuildings);

/**
 * @swagger
 * /api/buildings/search:
 *   get:
 *     tags: [Buildings]
 *     summary: Search buildings
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Matching buildings
 */
router.get("/buildings/search", buildingController.searchBuildings);

/**
 * @swagger
 * /api/buildings/{id}:
 *   get:
 *     tags: [Buildings]
 *     summary: Get a building by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Building details
 *       404:
 *         description: Building not found
 */
router.get("/buildings/:id", buildingController.getBuildingById);

/**
 * @swagger
 * /api/buildings/{id}:
 *   put:
 *     tags: [Buildings]
 *     summary: Update a building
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
 *               address:
 *                 type: string
 *               floors:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Building updated
 *       404:
 *         description: Building not found
 */
router.put("/buildings/:id", buildingController.updateBuilding);

/**
 * @swagger
 * /api/buildings/{id}:
 *   delete:
 *     tags: [Buildings]
 *     summary: Delete a building
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Building deleted
 *       404:
 *         description: Building not found
 */
router.delete("/buildings/:id", buildingController.deleteBuilding);

module.exports = router;
