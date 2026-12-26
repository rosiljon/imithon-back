const Joi = require("joi");

const validateTuitionPayment = (tuitionPayment) => {
    const schema = Joi.object({
        student_id: Joi.number().integer().required(),
        semester_id: Joi.number().integer().required(),
        amount: Joi.number().positive().required(),
        method: Joi.string().min(1).max(20).required(),
        paid_at: Joi.date().required()
    });

    return schema.validate(tuitionPayment);
};

module.exports = { validateTuitionPayment };