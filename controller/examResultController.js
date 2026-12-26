const { ExamResult } = require("../model");
const { validateExamResult } = require("../validations/examResultValidation");
const { Op } = require("sequelize");

exports.createExamResult = async (req, res) => {
    const { error } = validateExamResult(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const examResult = await ExamResult.create(req.body);
        res.status(201).send(examResult);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getExamResults = async (req, res) => {
    try {
        const examResults = await ExamResult.findAll();
        res.status(200).send(examResults);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getExamResultById = async (req, res) => {
    try {
        const examResult = await ExamResult.findByPk(req.params.id);
        if (!examResult) return res.status(404).send("Exam result not found");

        res.status(200).send(examResult);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateExamResult = async (req, res) => {
    const { error } = validateExamResult(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const examResult = await ExamResult.findByPk(req.params.id);
        if (!examResult) return res.status(404).send("Exam result not found");

        await examResult.update(req.body);
        res.status(200).send(examResult);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteExamResult = async (req, res) => {
    try {
        const examResult = await ExamResult.findByPk(req.params.id);
        if (!examResult) return res.status(404).send("Exam result not found");

        const examResultData = examResult.toJSON();
        await examResult.destroy();

        res.status(200).send(examResultData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.searchExamResults = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const examResults = await ExamResult.findAll({
            where: {
                [Op.or]: [
                    { exam_id: { [Op.eq]: Number(query) } },
                    { student_id: { [Op.eq]: Number(query) } },
                    { score: { [Op.eq]: Number(query) } }
                ]
            }
        });

        res.status(200).send(examResults);
    } catch (error) {
        res.status(500).send(error.message);
    }
};