const { StudentParent } = require("../model");
const { validateStudentParent } = require("../validations/studentParentValidation");
const { Op } = require("sequelize");

exports.createStudentParent = async (req, res) => {
    const { error } = validateStudentParent(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const studentParent = await StudentParent.create(req.body);
        res.status(201).send(studentParent);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getStudentParents = async (req, res) => {
    try {
        const studentParents = await StudentParent.findAll();
        res.status(200).send(studentParents);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getStudentParentById = async (req, res) => {
    try {
        const studentParent = await StudentParent.findByPk(req.params.id);
        if (!studentParent) return res.status(404).send("StudentParent not found");

        res.status(200).send(studentParent);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateStudentParent = async (req, res) => {
    const { error } = validateStudentParent(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const studentParent = await StudentParent.findByPk(req.params.id);
        if (!studentParent) return res.status(404).send("StudentParent not found");

        await studentParent.update(req.body);
        res.status(200).send(studentParent);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteStudentParent = async (req, res) => {
    try {
        const studentParent = await StudentParent.findByPk(req.params.id);
        if (!studentParent) return res.status(404).send("StudentParent not found");

        const studentParentData = studentParent.toJSON();
        await studentParent.destroy();

        res.status(200).send(studentParentData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.searchStudentParents = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const studentParents = await StudentParent.findAll({
            where: {
                relation: { [Op.iLike]: `%${query}%` }
            }
        });

        res.status(200).send(studentParents);
    } catch (error) {
        res.status(500).send(error.message);
    }
};