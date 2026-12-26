const Joi = require("joi");

const validateSubmission = (submission) => {
    const schema = Joi.object({
        assignment_id: Joi.number().integer().required(),
        student_id: Joi.number().integer().required(),
        submitted_at: Joi.date().required(),
        file_url: Joi.string().max(255).allow(null, ""),
        score: Joi.number().integer().allow(null)
    });

    return schema.validate(submission);
};

module.exports = { validateSubmission };