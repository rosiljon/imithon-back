const Joi = require("joi");

const validateCoursePrerequisite = (coursePrerequisite) => {
    const schema = Joi.object({
        course_id: Joi.number().integer().required(),
        prerequisite_id: Joi.number().integer().required()
    });

    return schema.validate(coursePrerequisite);
};

module.exports = { validateCoursePrerequisite };