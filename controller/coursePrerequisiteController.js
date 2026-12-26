const { CoursePrerequisite } = require("../model");
const { validateCoursePrerequisite } = require("../validations/coursePrerequisiteValidation");
const { Op } = require("sequelize");

exports.createCoursePrerequisite = async (req, res) => {
    const { error } = validateCoursePrerequisite(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const coursePrerequisite = await CoursePrerequisite.create(req.body);
        res.status(201).send(coursePrerequisite);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getCoursePrerequisites = async (req, res) => {
    try {
        const coursePrerequisites = await CoursePrerequisite.findAll();
        res.status(200).send(coursePrerequisites);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getCoursePrerequisiteById = async (req, res) => {
    try {
        const coursePrerequisite = await CoursePrerequisite.findByPk(req.params.id);
        if (!coursePrerequisite) return res.status(404).send("CoursePrerequisite not found");

        res.status(200).send(coursePrerequisite);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateCoursePrerequisite = async (req, res) => {
    const { error } = validateCoursePrerequisite(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const coursePrerequisite = await CoursePrerequisite.findByPk(req.params.id);
        if (!coursePrerequisite) return res.status(404).send("CoursePrerequisite not found");

        await coursePrerequisite.update(req.body);
        res.status(200).send(coursePrerequisite);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteCoursePrerequisite = async (req, res) => {
    try {
        const coursePrerequisite = await CoursePrerequisite.findByPk(req.params.id);
        if (!coursePrerequisite) return res.status(404).send("CoursePrerequisite not found");

        const coursePrerequisiteData = coursePrerequisite.toJSON();
        await coursePrerequisite.destroy();

        res.status(200).send(coursePrerequisiteData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.searchCoursePrerequisites = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const coursePrerequisites = await CoursePrerequisite.findAll({
            where: {
                [Op.or]: [
                    { course_id: { [Op.eq]: query } },
                    { prerequisite_id: { [Op.eq]: query } }
                ]
            }
        });

        res.status(200).send(coursePrerequisites);
    } catch (error) {
        res.status(500).send(error.message);
    }
};