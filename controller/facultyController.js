const { Faculty } = require("../model");
const { validateFaculty } = require("../validations/facultyValidation");
const { Op } = require("sequelize");

exports.createFaculty = async (req, res) => {
    const { error } = validateFaculty(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const faculty = await Faculty.create(req.body);
        res.status(201).send(faculty);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getFaculties = async (req, res) => {
    try {
        const faculties = await Faculty.findAll();
        res.status(200).send(faculties);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getFacultyById = async (req, res) => {
    try {
        const faculty = await Faculty.findByPk(req.params.id);
        if (!faculty) return res.status(404).send("Faculty not found");

        res.status(200).send(faculty);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateFaculty = async (req, res) => {
    const { error } = validateFaculty(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const faculty = await Faculty.findByPk(req.params.id);
        if (!faculty) return res.status(404).send("Faculty not found");

        await faculty.update(req.body);
        res.status(200).send(faculty);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteFaculty = async (req, res) => {
    try {
        const faculty = await Faculty.findByPk(req.params.id);
        if (!faculty) return res.status(404).send("Faculty not found");

        const facultyData = faculty.toJSON();
        await faculty.destroy();

        res.status(200).send(facultyData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.searchFaculties = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const faculties = await Faculty.findAll({
            where: {
                [Op.or]: [
                    { name: { [Op.iLike]: `%${query}%` } },
                    { dean_name: { [Op.iLike]: `%${query}%` } },
                    { phone_number: { [Op.iLike]: `%${query}%` } }
                ]
            }
        });

        res.status(200).send(faculties);
    } catch (error) {
        res.status(500).send(error.message);
    }
};