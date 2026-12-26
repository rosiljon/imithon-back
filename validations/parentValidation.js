const Joi = require("joi");

const validateParent = (parent) => {
    const schema = Joi.object({
        first_name: Joi.string().min(1).max(50).required(),
        last_name: Joi.string().min(1).max(50).required(),
        phone_number: Joi.string().min(1).max(20).required(),
        workplace: Joi.string().max(120)
    });

    return schema.validate(parent);
};

module.exports = { validateParent };