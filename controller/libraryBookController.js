const { LibraryBook } = require("../model");
const { validateLibraryBook } = require("../validations/libraryBookValidation");
const { Op } = require("sequelize");

exports.createLibraryBook = async (req, res) => {
    const { error } = validateLibraryBook(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const libraryBook = await LibraryBook.create(req.body);
        res.status(201).send(libraryBook);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getLibraryBooks = async (req, res) => {
    try {
        const libraryBooks = await LibraryBook.findAll();
        res.status(200).send(libraryBooks);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getLibraryBookById = async (req, res) => {
    try {
        const libraryBook = await LibraryBook.findByPk(req.params.id);
        if (!libraryBook) return res.status(404).send("Library book not found");

        res.status(200).send(libraryBook);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateLibraryBook = async (req, res) => {
    const { error } = validateLibraryBook(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const libraryBook = await LibraryBook.findByPk(req.params.id);
        if (!libraryBook) return res.status(404).send("Library book not found");

        await libraryBook.update(req.body);
        res.status(200).send(libraryBook);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteLibraryBook = async (req, res) => {
    try {
        const libraryBook = await LibraryBook.findByPk(req.params.id);
        if (!libraryBook) return res.status(404).send("Library book not found");

        const libraryBookData = libraryBook.toJSON();
        await libraryBook.destroy();

        res.status(200).send(libraryBookData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.searchLibraryBooks = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const libraryBooks = await LibraryBook.findAll({
            where: {
                [Op.or]: [
                    { title: { [Op.iLike]: `%${query}%` } },
                    { author: { [Op.iLike]: `%${query}%` } },
                    { isbn: { [Op.iLike]: `%${query}%` } }
                ]
            }
        });

        res.status(200).send(libraryBooks);
    } catch (error) {
        res.status(500).send(error.message);
    }
};