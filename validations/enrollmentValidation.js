const Joi = require("joi");

const validateEnrollment = (enrollment) => {
    const schema = Joi.object({
        student_id: Joi.number().integer().required(),
        offering_id: Joi.number().integer().required(),
        enrolled_at: Joi.date().required(),
        final_grade: Joi.number().integer().allow(null)
    });

    return schema.validate(enrollment);
};

module.exports = { validateEnrollment };