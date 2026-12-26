const express = require("express");
const router = express.Router();

const {
    createSchedule,
    getSchedules,
    getScheduleById,
    updateSchedule,
    deleteSchedule,
    searchSchedules
} = require("../controller/scheduleController");

/**
 * @swagger
 * tags:
 *   name: Schedules
 *   description: Schedule management
 */

/**
 * @swagger
 * /api/schedules:
 *   post:
 *     summary: Create schedule
 *     tags: [Schedules]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - offering_id
 *               - room_id
 *               - week_day
 *               - start_time
 *               - end_time
 *             properties:
 *               offering_id:
 *                 type: integer
 *               room_id:
 *                 type: integer
 *               week_day:
 *                 type: integer
 *               start_time:
 *                 type: string
 *               end_time:
 *                 type: string
 *     responses:
 *       201:
 *         description: Schedule created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post("/schedules", createSchedule);

/**
 * @swagger
 * /api/schedules:
 *   get:
 *     summary: Get all schedules
 *     tags: [Schedules]
 *     responses:
 *       200:
 *         description: List of schedules
 *       500:
 *         description: Server error
 */
router.get("/schedules", getSchedules);

/**
 * @swagger
 * /api/schedules/search:
 *   get:
 *     summary: Search schedules
 *     tags: [Schedules]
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
router.get("/schedules/search", searchSchedules);

/**
 * @swagger
 * /api/schedules/{id}:
 *   get:
 *     summary: Get schedule by ID
 *     tags: [Schedules]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Schedule found
 *       404:
 *         description: Schedule not found
 *       500:
 *         description: Server error
 */
router.get("/schedules/:id", getScheduleById);

/**
 * @swagger
 * /api/schedules/{id}:
 *   put:
 *     summary: Update schedule
 *     tags: [Schedules]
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
 *               - offering_id
 *               - room_id
 *               - week_day
 *               - start_time
 *               - end_time
 *             properties:
 *               offering_id:
 *                 type: integer
 *               room_id:
 *                 type: integer
 *               week_day:
 *                 type: integer
 *               start_time:
 *                 type: string
 *               end_time:
 *                 type: string
 *     responses:
 *       200:
 *         description: Schedule updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Schedule not found
 *       500:
 *         description: Server error
 */
router.put("/schedules/:id", updateSchedule);

/**
 * @swagger
 * /api/schedules/{id}:
 *   delete:
 *     summary: Delete schedule
 *     tags: [Schedules]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Schedule deleted
 *       404:
 *         description: Schedule not found
 *       500:
 *         description: Server error
 */
router.delete("/schedules/:id", deleteSchedule);

module.exports = router;