const { TuitionPayment } = require("../model");
const { validateTuitionPayment } = require("../validations/tuitionPaymentValidation");
const { Op } = require("sequelize");

exports.createTuitionPayment = async (req, res) => {
    const { error } = validateTuitionPayment(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const tuitionPayment = await TuitionPayment.create(req.body);
        res.status(201).send(tuitionPayment);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getTuitionPayments = async (req, res) => {
    try {
        const tuitionPayments = await TuitionPayment.findAll();
        res.status(200).send(tuitionPayments);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getTuitionPaymentById = async (req, res) => {
    try {
        const tuitionPayment = await TuitionPayment.findByPk(req.params.id);
        if (!tuitionPayment) return res.status(404).send("Tuition payment not found");

        res.status(200).send(tuitionPayment);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateTuitionPayment = async (req, res) => {
    const { error } = validateTuitionPayment(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const tuitionPayment = await TuitionPayment.findByPk(req.params.id);
        if (!tuitionPayment) return res.status(404).send("Tuition payment not found");

        await tuitionPayment.update(req.body);
        res.status(200).send(tuitionPayment);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteTuitionPayment = async (req, res) => {
    try {
        const tuitionPayment = await TuitionPayment.findByPk(req.params.id);
        if (!tuitionPayment) return res.status(404).send("Tuition payment not found");

        const tuitionPaymentData = tuitionPayment.toJSON();
        await tuitionPayment.destroy();

        res.status(200).send(tuitionPaymentData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.searchTuitionPayments = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const tuitionPayments = await TuitionPayment.findAll({
            where: {
                [Op.or]: [
                    { student_id: { [Op.eq]: Number(query) || -1 } },
                    { semester_id: { [Op.eq]: Number(query) || -1 } },
                    { method: { [Op.iLike]: `%${query}%` } }
                ]
            }
        });

        res.status(200).send(tuitionPayments);
    } catch (error) {
        res.status(500).send(error.message);
    }
};