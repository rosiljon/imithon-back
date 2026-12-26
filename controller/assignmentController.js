const { Assignment } = require("../model");
const { validateAssignment } = require("../validations/assignmentValidation");
const { Op } = require("sequelize");

exports.createAssignment = async (req, res) => {
    const { error } = validateAssignment(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const assignment = await Assignment.create(req.body);
        res.status(201).send(assignment);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getAssignments = async (req, res) => {
    try {
        const assignments = await Assignment.findAll();
        res.status(200).send(assignments);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getAssignmentById = async (req, res) => {
    try {
        const assignment = await Assignment.findByPk(req.params.id);
        if (!assignment) return res.status(404).send("Assignment not found");

        res.status(200).send(assignment);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateAssignment = async (req, res) => {
    const { error } = validateAssignment(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const assignment = await Assignment.findByPk(req.params.id);
        if (!assignment) return res.status(404).send("Assignment not found");

        await assignment.update(req.body);
        res.status(200).send(assignment);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteAssignment = async (req, res) => {
    try {
        const assignment = await Assignment.findByPk(req.params.id);
        if (!assignment) return res.status(404).send("Assignment not found");

        const assignmentData = assignment.toJSON();
        await assignment.destroy();

        res.status(200).send(assignmentData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.searchAssignments = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const assignments = await Assignment.findAll({
            where: {
                [Op.or]: [
                    { offering_id: { [Op.eq]: query } },
                    { title: { [Op.iLike]: `%${query}%` } },
                    { description: { [Op.iLike]: `%${query}%` } }
                ]
            }
        });

        res.status(200).send(assignments);
    } catch (error) {
        res.status(500).send(error.message);
    }
};