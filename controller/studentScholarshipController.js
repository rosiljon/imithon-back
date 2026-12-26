const { StudentScholarship } = require("../model");
const { validateStudentScholarship } = require("../validations/studentScholarshipValidation");
const { Op } = require("sequelize");

exports.createStudentScholarship = async (req, res) => {
    const { error } = validateStudentScholarship(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const studentScholarship = await StudentScholarship.create(req.body);
        res.status(201).send(studentScholarship);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getStudentScholarships = async (req, res) => {
    try {
        const studentScholarships = await StudentScholarship.findAll();
        res.status(200).send(studentScholarships);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getStudentScholarshipById = async (req, res) => {
    try {
        const studentScholarship = await StudentScholarship.findByPk(req.params.id);
        if (!studentScholarship) return res.status(404).send("Student scholarship not found");

        res.status(200).send(studentScholarship);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateStudentScholarship = async (req, res) => {
    const { error } = validateStudentScholarship(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const studentScholarship = await StudentScholarship.findByPk(req.params.id);
        if (!studentScholarship) return res.status(404).send("Student scholarship not found");

        await studentScholarship.update(req.body);
        res.status(200).send(studentScholarship);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteStudentScholarship = async (req, res) => {
    try {
        const studentScholarship = await StudentScholarship.findByPk(req.params.id);
        if (!studentScholarship) return res.status(404).send("Student scholarship not found");

        const studentScholarshipData = studentScholarship.toJSON();
        await studentScholarship.destroy();

        res.status(200).send(studentScholarshipData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.searchStudentScholarships = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const studentScholarships = await StudentScholarship.findAll({
            where: {
                [Op.or]: [
                    { student_id: { [Op.eq]: Number(query) } },
                    { scholarship_id: { [Op.eq]: Number(query) } },
                    { semester_id: { [Op.eq]: Number(query) } }
                ]
            }
        });

        res.status(200).send(studentScholarships);
    } catch (error) {
        res.status(500).send(error.message);
    }
};