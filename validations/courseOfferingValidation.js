const Joi = require("joi");

const validateCourseOffering = (courseOffering) => {
    const schema = Joi.object({
        course_id: Joi.number().integer().required(),
        semester_id: Joi.number().integer().required(),
        teacher_id: Joi.number().integer().required(),
        max_students: Joi.number().integer().positive().required()
    });

    return schema.validate(courseOffering);
};

module.exports = { validateCourseOffering };