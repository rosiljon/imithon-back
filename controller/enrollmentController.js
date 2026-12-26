const { Enrollment } = require("../model");
const { validateEnrollment } = require("../validations/enrollmentValidation");
const { Op } = require("sequelize");

exports.createEnrollment = async (req, res) => {
    const { error } = validateEnrollment(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const enrollment = await Enrollment.create(req.body);
        res.status(201).send(enrollment);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getEnrollments = async (req, res) => {
    try {
        const enrollments = await Enrollment.findAll();
        res.status(200).send(enrollments);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getEnrollmentById = async (req, res) => {
    try {
        const enrollment = await Enrollment.findByPk(req.params.id);
        if (!enrollment) return res.status(404).send("Enrollment not found");

        res.status(200).send(enrollment);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateEnrollment = async (req, res) => {
    const { error } = validateEnrollment(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const enrollment = await Enrollment.findByPk(req.params.id);
        if (!enrollment) return res.status(404).send("Enrollment not found");

        await enrollment.update(req.body);
        res.status(200).send(enrollment);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteEnrollment = async (req, res) => {
    try {
        const enrollment = await Enrollment.findByPk(req.params.id);
        if (!enrollment) return res.status(404).send("Enrollment not found");

        const enrollmentData = enrollment.toJSON();
        await enrollment.destroy();

        res.status(200).send(enrollmentData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.searchEnrollments = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const enrollments = await Enrollment.findAll({
            where: {
                [Op.or]: [
                    { student_id: { [Op.eq]: Number(query) } },
                    { offering_id: { [Op.eq]: Number(query) } },
                    { final_grade: { [Op.eq]: Number(query) } }
                ]
            }
        });

        res.status(200).send(enrollments);
    } catch (error) {
        res.status(500).send(error.message);
    }
};