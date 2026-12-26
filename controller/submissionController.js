const { Submission } = require("../model");
const { validateSubmission } = require("../validations/submissionValidation");
const { Op } = require("sequelize");

exports.createSubmission = async (req, res) => {
    const { error } = validateSubmission(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const submission = await Submission.create(req.body);
        res.status(201).send(submission);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getSubmissions = async (req, res) => {
    try {
        const submissions = await Submission.findAll();
        res.status(200).send(submissions);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getSubmissionById = async (req, res) => {
    try {
        const submission = await Submission.findByPk(req.params.id);
        if (!submission) return res.status(404).send("Submission not found");

        res.status(200).send(submission);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateSubmission = async (req, res) => {
    const { error } = validateSubmission(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const submission = await Submission.findByPk(req.params.id);
        if (!submission) return res.status(404).send("Submission not found");

        await submission.update(req.body);
        res.status(200).send(submission);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteSubmission = async (req, res) => {
    try {
        const submission = await Submission.findByPk(req.params.id);
        if (!submission) return res.status(404).send("Submission not found");

        const submissionData = submission.toJSON();
        await submission.destroy();

        res.status(200).send(submissionData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.searchSubmissions = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const submissions = await Submission.findAll({
            where: {
                [Op.or]: [
                    { assignment_id: { [Op.eq]: Number(query) } },
                    { student_id: { [Op.eq]: Number(query) } },
                    { file_url: { [Op.iLike]: `%${query}%` } }
                ]
            }
        });

        res.status(200).send(submissions);
    } catch (error) {
        res.status(500).send(error.message);
    }
};