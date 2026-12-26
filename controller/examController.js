const { Exam } = require("../model");
const { validateExam } = require("../validations/examValidation");
const { Op } = require("sequelize");

exports.createExam = async (req, res) => {
    const { error } = validateExam(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const exam = await Exam.create(req.body);
        res.status(201).send(exam);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getExams = async (req, res) => {
    try {
        const exams = await Exam.findAll();
        res.status(200).send(exams);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getExamById = async (req, res) => {
    try {
        const exam = await Exam.findByPk(req.params.id);
        if (!exam) return res.status(404).send("Exam not found");

        res.status(200).send(exam);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateExam = async (req, res) => {
    const { error } = validateExam(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const exam = await Exam.findByPk(req.params.id);
        if (!exam) return res.status(404).send("Exam not found");

        await exam.update(req.body);
        res.status(200).send(exam);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteExam = async (req, res) => {
    try {
        const exam = await Exam.findByPk(req.params.id);
        if (!exam) return res.status(404).send("Exam not found");

        const examData = exam.toJSON();
        await exam.destroy();

        res.status(200).send(examData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.searchExams = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const exams = await Exam.findAll({
            where: {
                [Op.or]: [
                    { offering_id: { [Op.eq]: query } },
                    { room_id: { [Op.eq]: query } },
                    { exam_type: { [Op.iLike]: `%${query}%` } }
                ]
            }
        });

        res.status(200).send(exams);
    } catch (error) {
        res.status(500).send(error.message);
    }
};