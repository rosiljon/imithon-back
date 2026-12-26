const Joi = require("joi");

const validateStudentScholarship = (studentScholarship) => {
    const schema = Joi.object({
        student_id: Joi.number().integer().required(),
        scholarship_id: Joi.number().integer().required(),
        semester_id: Joi.number().integer().required(),
        awarded_at: Joi.date().required()
    });

    return schema.validate(studentScholarship);
};

module.exports = { validateStudentScholarship };