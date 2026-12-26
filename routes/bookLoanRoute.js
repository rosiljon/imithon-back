const express = require("express");
const router = express.Router();
const bookLoanController = require("../controller/bookLoanController");

/**
 * @swagger
 * tags:
 *   name: BookLoans
 *   description: Book loan management
 */

/**
 * @swagger
 * /api/book-loans:
 *   post:
 *     summary: Create a book loan
 *     tags: [BookLoans]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - book_id
 *               - student_id
 *               - borrowed_at
 *               - due_date
 *             properties:
 *               book_id:
 *                 type: integer
 *               student_id:
 *                 type: integer
 *               borrowed_at:
 *                 type: string
 *                 format: date
 *               due_date:
 *                 type: string
 *                 format: date
 *               returned_at:
 *                 type: string
 *                 format: date
 *     responses:
 *       201:
 *         description: Book loan created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post("/book-loans", bookLoanController.createBookLoan);

/**
 * @swagger
 * /api/book-loans:
 *   get:
 *     summary: Get all book loans
 *     tags: [BookLoans]
 *     responses:
 *       200:
 *         description: List of book loans
 *       500:
 *         description: Server error
 */
router.get("/book-loans", bookLoanController.getBookLoans);

/**
 * @swagger
 * /api/book-loans/search:
 *   get:
 *     summary: Search book loans
 *     tags: [BookLoans]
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
router.get("/book-loans/search", bookLoanController.searchBookLoans);

/**
 * @swagger
 * /api/book-loans/{id}:
 *   get:
 *     summary: Get book loan by ID
 *     tags: [BookLoans]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Book loan found
 *       404:
 *         description: Book loan not found
 *       500:
 *         description: Server error
 */
router.get("/book-loans/:id", bookLoanController.getBookLoanById);

/**
 * @swagger
 * /api/book-loans/{id}:
 *   put:
 *     summary: Update book loan
 *     tags: [BookLoans]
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
 *               - book_id
 *               - student_id
 *               - borrowed_at
 *               - due_date
 *             properties:
 *               book_id:
 *                 type: integer
 *               student_id:
 *                 type: integer
 *               borrowed_at:
 *                 type: string
 *                 format: date
 *               due_date:
 *                 type: string
 *                 format: date
 *               returned_at:
 *                 type: string
 *                 format: date
 *     responses:
 *       200:
 *         description: Book loan updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Book loan not found
 *       500:
 *         description: Server error
 */
router.put("/book-loans/:id", bookLoanController.updateBookLoan);

/**
 * @swagger
 * /api/book-loans/{id}:
 *   delete:
 *     summary: Delete book loan
 *     tags: [BookLoans]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Book loan deleted
 *       404:
 *         description: Book loan not found
 *       500:
 *         description: Server error
 */
router.delete("/book-loans/:id", bookLoanController.deleteBookLoan);

module.exports = router;