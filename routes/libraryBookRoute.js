const express = require("express");
const router = express.Router();
const libraryBookController = require("../controller/libraryBookController");

/**
 * @swagger
 * tags:
 *   name: LibraryBooks
 *   description: Library book management
 */

/**
 * @swagger
 * /api/library-books:
 *   post:
 *     summary: Create a library book
 *     tags: [LibraryBooks]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - author
 *               - copies_total
 *             properties:
 *               title:
 *                 type: string
 *               author:
 *                 type: string
 *               isbn:
 *                 type: string
 *               published_year:
 *                 type: integer
 *               copies_total:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Library book created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Server error
 */
router.post("/library-books", libraryBookController.createLibraryBook);

/**
 * @swagger
 * /api/library-books:
 *   get:
 *     summary: Get all library books
 *     tags: [LibraryBooks]
 *     responses:
 *       200:
 *         description: List of library books
 */
router.get("/library-books", libraryBookController.getLibraryBooks);

/**
 * @swagger
 * /api/library-books/search:
 *   get:
 *     summary: Search library books
 *     tags: [LibraryBooks]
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
router.get("/library-books/search", libraryBookController.searchLibraryBooks);

/**
 * @swagger
 * /api/library-books/{id}:
 *   get:
 *     summary: Get library book by ID
 *     tags: [LibraryBooks]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Library book found
 *       404:
 *         description: Library book not found
 */
router.get("/library-books/:id", libraryBookController.getLibraryBookById);

/**
 * @swagger
 * /api/library-books/{id}:
 *   put:
 *     summary: Update library book
 *     tags: [LibraryBooks]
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
 *               title:
 *                 type: string
 *               author:
 *                 type: string
 *               isbn:
 *                 type: string
 *               published_year:
 *                 type: integer
 *               copies_total:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Library book updated
 *       404:
 *         description: Library book not found
 */
router.put("/library-books/:id", libraryBookController.updateLibraryBook);

/**
 * @swagger
 * /api/library-books/{id}:
 *   delete:
 *     summary: Delete library book
 *     tags: [LibraryBooks]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Library book deleted
 *       404:
 *         description: Library book not found
 */
router.delete("/library-books/:id", libraryBookController.deleteLibraryBook);

module.exports = router;