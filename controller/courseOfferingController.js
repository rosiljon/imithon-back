const { CourseOffering } = require("../model");
const { validateCourseOffering } = require("../validations/courseOfferingValidation");
const { Op } = require("sequelize");

exports.createCourseOffering = async (req, res) => {
    const { error } = validateCourseOffering(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const courseOffering = await CourseOffering.create(req.body);
        res.status(201).send(courseOffering);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getCourseOfferings = async (req, res) => {
    try {
        const courseOfferings = await CourseOffering.findAll();
        res.status(200).send(courseOfferings);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getCourseOfferingById = async (req, res) => {
    try {
        const courseOffering = await CourseOffering.findByPk(req.params.id);
        if (!courseOffering) return res.status(404).send("CourseOffering not found");

        res.status(200).send(courseOffering);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateCourseOffering = async (req, res) => {
    const { error } = validateCourseOffering(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const courseOffering = await CourseOffering.findByPk(req.params.id);
        if (!courseOffering) return res.status(404).send("CourseOffering not found");

        await courseOffering.update(req.body);
        res.status(200).send(courseOffering);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteCourseOffering = async (req, res) => {
    try {
        const courseOffering = await CourseOffering.findByPk(req.params.id);
        if (!courseOffering) return res.status(404).send("CourseOffering not found");

        const courseOfferingData = courseOffering.toJSON();
        await courseOffering.destroy();

        res.status(200).send(courseOfferingData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.searchCourseOfferings = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const courseOfferings = await CourseOffering.findAll({
            where: {
                [Op.or]: [
                    { course_id: { [Op.eq]: query } },
                    { semester_id: { [Op.eq]: query } },
                    { teacher_id: { [Op.eq]: query } }
                ]
            }
        });

        res.status(200).send(courseOfferings);
    } catch (error) {
        res.status(500).send(error.message);
    }
};