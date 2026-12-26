const Joi = require("joi");

const validateProgram = (program) => {
    const schema = Joi.object({
        department_id: Joi.number().integer().required(),
        name: Joi.string().min(1).max(120).required(),
        degree_level: Joi.string().min(1).max(20).required(),
        duration_years: Joi.number().integer().positive().required(),
        yearly_fee: Joi.number().positive().required()
    });

    return schema.validate(program);
};

module.exports = { validateProgram };