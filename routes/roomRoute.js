const express = require("express");
const router = express.Router();
const roomController = require("../controller/roomController");

/**
 * @swagger
 * tags:
 *   name: Rooms
 *   description: Room management
 */

/**
 * @swagger
 * /api/rooms:
 *   post:
 *     summary: Create a room
 *     tags: [Rooms]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - building_id
 *               - room_number
 *               - capacity
 *               - room_type
 *               - has_projector
 *             properties:
 *               building_id:
 *                 type: integer
 *               room_number:
 *                 type: string
 *               capacity:
 *                 type: integer
 *               room_type:
 *                 type: string
 *               has_projector:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Room created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post("/rooms", roomController.createRoom);

/**
 * @swagger
 * /api/rooms:
 *   get:
 *     summary: Get all rooms
 *     tags: [Rooms]
 *     responses:
 *       200:
 *         description: List of rooms
 *       500:
 *         description: Server error
 */
router.get("/rooms", roomController.getRooms);

/**
 * @swagger
 * /api/rooms/search:
 *   get:
 *     summary: Search rooms
 *     tags: [Rooms]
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
router.get("/rooms/search", roomController.searchRooms);

/**
 * @swagger
 * /api/rooms/{id}:
 *   get:
 *     summary: Get room by ID
 *     tags: [Rooms]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Room found
 *       404:
 *         description: Room not found
 *       500:
 *         description: Server error
 */
router.get("/rooms/:id", roomController.getRoomById);

/**
 * @swagger
 * /api/rooms/{id}:
 *   put:
 *     summary: Update room
 *     tags: [Rooms]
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
 *               - building_id
 *               - room_number
 *               - capacity
 *               - room_type
 *               - has_projector
 *             properties:
 *               building_id:
 *                 type: integer
 *               room_number:
 *                 type: string
 *               capacity:
 *                 type: integer
 *               room_type:
 *                 type: string
 *               has_projector:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Room updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Room not found
 *       500:
 *         description: Server error
 */
router.put("/rooms/:id", roomController.updateRoom);

/**
 * @swagger
 * /api/rooms/{id}:
 *   delete:
 *     summary: Delete room
 *     tags: [Rooms]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Room deleted
 *       404:
 *         description: Room not found
 *       500:
 *         description: Server error
 */
router.delete("/rooms/:id", roomController.deleteRoom);

module.exports = router;