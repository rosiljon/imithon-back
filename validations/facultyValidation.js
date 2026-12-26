const Joi = require("joi");

const validateFaculty = (faculty) => {
    const schema = Joi.object({
        name: Joi.string().min(1).max(100).required(),
        dean_name: Joi.string().min(1).max(100).required(),
        phone_number: Joi.string().min(1).max(20).required(),
        founded_year: Joi.number().integer().min(1800)
    });

    return schema.validate(faculty);
};

module.exports = { validateFaculty };