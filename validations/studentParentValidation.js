const Joi = require("joi");

const validateStudentParent = (studentParent) => {
    const schema = Joi.object({
        student_id: Joi.number().integer().required(),
        parent_id: Joi.number().integer().required(),
        relation: Joi.string().min(1).max(20).required()
    });

    return schema.validate(studentParent);
};

module.exports = { validateStudentParent };