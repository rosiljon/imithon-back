const Joi = require("joi");

const validateGroup = (group) => {
    const schema = Joi.object({
        program_id: Joi.number().integer().required(),
        curator_id: Joi.number().integer().allow(null),
        name: Joi.string().min(1).max(20).required(),
        start_year: Joi.number().integer().required(),
        language: Joi.string().min(1).max(10).required()
    });

    return schema.validate(group);
};

module.exports = { validateGroup };