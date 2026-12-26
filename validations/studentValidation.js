const Joi = require("joi");

const validateStudent = (student) => {
    const schema = Joi.object({
        group_id: Joi.number().integer().required(),
        first_name: Joi.string().min(1).max(50).required(),
        last_name: Joi.string().min(1).max(50).required(),
        birth_date: Joi.date().required(),
        gender: Joi.string().min(1).max(10).required(),
        email: Joi.string().email().max(120).allow(null, ""),
        phone_number: Joi.string().max(20).allow(null, ""),
        enrolled_at: Joi.date().required(),
        status: Joi.string().min(1).max(20).required()
    });

    return schema.validate(student);
};

module.exports = { validateStudent };