const Joi = require("joi");

const validateAssignment = (assignment) => {
    const schema = Joi.object({
        offering_id: Joi.number().integer().required(),
        title: Joi.string().min(1).max(150).required(),
        description: Joi.string().allow(null, ""),
        deadline: Joi.date().required(),
        max_score: Joi.number().integer().positive().required()
    });

    return schema.validate(assignment);
};

module.exports = { validateAssignment };