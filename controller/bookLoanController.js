const { BookLoan } = require("../model");
const { validateBookLoan } = require("../validations/bookLoanValidation");
const { Op } = require("sequelize");

exports.createBookLoan = async (req, res) => {
    const { error } = validateBookLoan(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const bookLoan = await BookLoan.create(req.body);
        res.status(201).send(bookLoan);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getBookLoans = async (req, res) => {
    try {
        const bookLoans = await BookLoan.findAll();
        res.status(200).send(bookLoans);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getBookLoanById = async (req, res) => {
    try {
        const bookLoan = await BookLoan.findByPk(req.params.id);
        if (!bookLoan) return res.status(404).send("Book loan not found");

        res.status(200).send(bookLoan);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateBookLoan = async (req, res) => {
    const { error } = validateBookLoan(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const bookLoan = await BookLoan.findByPk(req.params.id);
        if (!bookLoan) return res.status(404).send("Book loan not found");

        await bookLoan.update(req.body);
        res.status(200).send(bookLoan);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteBookLoan = async (req, res) => {
    try {
        const bookLoan = await BookLoan.findByPk(req.params.id);
        if (!bookLoan) return res.status(404).send("Book loan not found");

        const bookLoanData = bookLoan.toJSON();
        await bookLoan.destroy();

        res.status(200).send(bookLoanData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.searchBookLoans = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const bookLoans = await BookLoan.findAll({
            where: {
                [Op.or]: [
                    { book_id: { [Op.eq]: Number(query) } },
                    { student_id: { [Op.eq]: Number(query) } }
                ]
            }
        });

        res.status(200).send(bookLoans);
    } catch (error) {
        res.status(500).send(error.message);
    }
};