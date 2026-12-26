const Joi = require("joi");

const validateScholarship = (scholarship) => {
    const schema = Joi.object({
        name: Joi.string().min(1).max(100).required(),
        monthly_amount: Joi.number().positive().required(),
        min_gpa: Joi.number().min(0).max(4).required()
    });

    return schema.validate(scholarship);
};

module.exports = { validateScholarship };