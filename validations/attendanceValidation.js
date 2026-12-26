const Joi = require("joi");

const validateAttendance = (attendance) => {
    const schema = Joi.object({
        lesson_id: Joi.number().integer().required(),
        student_id: Joi.number().integer().required(),
        is_present: Joi.boolean().required(),
        reason: Joi.string().max(150).allow(null, "")
    });

    return schema.validate(attendance);
};

module.exports = { validateAttendance };