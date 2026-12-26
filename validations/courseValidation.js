const Joi = require("joi");

const validateCourse = (course) => {
    const schema = Joi.object({
        department_id: Joi.number().integer().required(),
        code: Joi.string().min(1).max(15).required(),
        name: Joi.string().min(1).max(120).required(),
        credits: Joi.number().integer().positive().required(),
        description: Joi.string().allow("")
    });

    return schema.validate(course);
};

module.exports = { validateCourse };