const express = require("express");
const router = express.Router();
const tuitionPaymentController = require("../controller/tuitionPaymentController");

/**
 * @swagger
 * tags:
 *   name: TuitionPayments
 *   description: Tuition payment management
 */

/**
 * @swagger
 * /api/tuition-payments:
 *   post:
 *     summary: Create tuition payment
 *     tags: [TuitionPayments]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - student_id
 *               - semester_id
 *               - amount
 *               - method
 *               - paid_at
 *             properties:
 *               student_id:
 *                 type: integer
 *               semester_id:
 *                 type: integer
 *               amount:
 *                 type: number
 *               method:
 *                 type: string
 *               paid_at:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       201:
 *         description: Tuition payment created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post("/tuition-payments", tuitionPaymentController.createTuitionPayment);

/**
 * @swagger
 * /api/tuition-payments:
 *   get:
 *     summary: Get all tuition payments
 *     tags: [TuitionPayments]
 *     responses:
 *       200:
 *         description: List of tuition payments
 *       500:
 *         description: Server error
 */
router.get("/tuition-payments", tuitionPaymentController.getTuitionPayments);

/**
 * @swagger
 * /api/tuition-payments/search:
 *   get:
 *     summary: Search tuition payments
 *     tags: [TuitionPayments]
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
router.get("/tuition-payments/search", tuitionPaymentController.searchTuitionPayments);

/**
 * @swagger
 * /api/tuition-payments/{id}:
 *   get:
 *     summary: Get tuition payment by ID
 *     tags: [TuitionPayments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Tuition payment found
 *       404:
 *         description: Tuition payment not found
 *       500:
 *         description: Server error
 */
router.get("/tuition-payments/:id", tuitionPaymentController.getTuitionPaymentById);

/**
 * @swagger
 * /api/tuition-payments/{id}:
 *   put:
 *     summary: Update tuition payment
 *     tags: [TuitionPayments]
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
 *               - semester_id
 *               - amount
 *               - method
 *               - paid_at
 *             properties:
 *               student_id:
 *                 type: integer
 *               semester_id:
 *                 type: integer
 *               amount:
 *                 type: number
 *               method:
 *                 type: string
 *               paid_at:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       200:
 *         description: Tuition payment updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Tuition payment not found
 *       500:
 *         description: Server error
 */
router.put("/tuition-payments/:id", tuitionPaymentController.updateTuitionPayment);

/**
 * @swagger
 * /api/tuition-payments/{id}:
 *   delete:
 *     summary: Delete tuition payment
 *     tags: [TuitionPayments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Tuition payment deleted
 *       404:
 *         description: Tuition payment not found
 *       500:
 *         description: Server error
 */
router.delete("/tuition-payments/:id", tuitionPaymentController.deleteTuitionPayment);

module.exports = router;