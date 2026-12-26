const { Semester } = require("../model");
const { validateSemester } = require("../validations/semesterValidation");
const { Op } = require("sequelize");

exports.createSemester = async (req, res) => {
    const { error } = validateSemester(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const semester = await Semester.create(req.body);
        res.status(201).send(semester);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getSemesters = async (req, res) => {
    try {
        const semesters = await Semester.findAll();
        res.status(200).send(semesters);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getSemesterById = async (req, res) => {
    try {
        const semester = await Semester.findByPk(req.params.id);
        if (!semester) return res.status(404).send("Semester not found");

        res.status(200).send(semester);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateSemester = async (req, res) => {
    const { error } = validateSemester(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const semester = await Semester.findByPk(req.params.id);
        if (!semester) return res.status(404).send("Semester not found");

        await semester.update(req.body);
        res.status(200).send(semester);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteSemester = async (req, res) => {
    try {
        const semester = await Semester.findByPk(req.params.id);
        if (!semester) return res.status(404).send("Semester not found");

        const semesterData = semester.toJSON();
        await semester.destroy();

        res.status(200).send(semesterData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.searchSemesters = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const semesters = await Semester.findAll({
            where: {
                name: { [Op.iLike]: `%${query}%` }
            }
        });

        res.status(200).send(semesters);
    } catch (error) {
        res.status(500).send(error.message);
    }
};