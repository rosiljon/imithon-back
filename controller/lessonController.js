const { Lesson } = require("../model");
const { validateLesson } = require("../validations/lessonValidation");
const { Op } = require("sequelize");

exports.createLesson = async (req, res) => {
    const { error } = validateLesson(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const lesson = await Lesson.create(req.body);
        res.status(201).send(lesson);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getLessons = async (req, res) => {
    try {
        const lessons = await Lesson.findAll();
        res.status(200).send(lessons);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getLessonById = async (req, res) => {
    try {
        const lesson = await Lesson.findByPk(req.params.id);
        if (!lesson) return res.status(404).send("Lesson not found");

        res.status(200).send(lesson);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateLesson = async (req, res) => {
    const { error } = validateLesson(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const lesson = await Lesson.findByPk(req.params.id);
        if (!lesson) return res.status(404).send("Lesson not found");

        await lesson.update(req.body);
        res.status(200).send(lesson);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteLesson = async (req, res) => {
    try {
        const lesson = await Lesson.findByPk(req.params.id);
        if (!lesson) return res.status(404).send("Lesson not found");

        const lessonData = lesson.toJSON();
        await lesson.destroy();

        res.status(200).send(lessonData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.searchLessons = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const lessons = await Lesson.findAll({
            where: {
                [Op.or]: [
                    { offering_id: { [Op.eq]: query } },
                    { room_id: { [Op.eq]: query } },
                    { topic: { [Op.iLike]: `%${query}%` } },
                    { lesson_type: { [Op.iLike]: `%${query}%` } }
                ]
            }
        });

        res.status(200).send(lessons);
    } catch (error) {
        res.status(500).send(error.message);
    }
};