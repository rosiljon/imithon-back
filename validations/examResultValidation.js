const Joi = require("joi");

const validateExamResult = (examResult) => {
    const schema = Joi.object({
        exam_id: Joi.number().integer().required(),
        student_id: Joi.number().integer().required(),
        score: Joi.number().integer().required(),
        is_retake: Joi.boolean().required()
    });

    return schema.validate(examResult);
};

module.exports = { validateExamResult };