const { Course } = require("../model");
const { validateCourse } = require("../validations/courseValidation");
const { Op } = require("sequelize");

exports.createCourse = async (req, res) => {
    const { error } = validateCourse(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const course = await Course.create(req.body);
        res.status(201).send(course);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getCourses = async (req, res) => {
    try {
        const courses = await Course.findAll();
        res.status(200).send(courses);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getCourseById = async (req, res) => {
    try {
        const course = await Course.findByPk(req.params.id);
        if (!course) return res.status(404).send("Course not found");

        res.status(200).send(course);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateCourse = async (req, res) => {
    const { error } = validateCourse(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const course = await Course.findByPk(req.params.id);
        if (!course) return res.status(404).send("Course not found");

        await course.update(req.body);
        res.status(200).send(course);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteCourse = async (req, res) => {
    try {
        const course = await Course.findByPk(req.params.id);
        if (!course) return res.status(404).send("Course not found");

        const courseData = course.toJSON();
        await course.destroy();

        res.status(200).send(courseData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.searchCourses = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const courses = await Course.findAll({
            where: {
                [Op.or]: [
                    { code: { [Op.iLike]: `%${query}%` } },
                    { name: { [Op.iLike]: `%${query}%` } },
                    { description: { [Op.iLike]: `%${query}%` } }
                ]
            }
        });

        res.status(200).send(courses);
    } catch (error) {
        res.status(500).send(error.message);
    }
};