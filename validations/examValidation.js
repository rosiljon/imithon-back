const Joi = require("joi");

const validateExam = (exam) => {
    const schema = Joi.object({
        offering_id: Joi.number().integer().required(),
        room_id: Joi.number().integer().required(),
        exam_type: Joi.string().min(1).max(20).required(),
        exam_date: Joi.date().required(),
        max_score: Joi.number().integer().positive().required()
    });

    return schema.validate(exam);
};

module.exports = { validateExam };