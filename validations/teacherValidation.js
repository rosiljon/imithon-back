const Joi = require("joi");

const validateTeacher = (teacher) => {
    const schema = Joi.object({
        department_id: Joi.number().integer().required(),
        first_name: Joi.string().min(1).max(50).required(),
        last_name: Joi.string().min(1).max(50).required(),
        academic_degree: Joi.string().max(30),
        email: Joi.string().email().max(120).required(),
        phone_number: Joi.string().max(20),
        hire_date: Joi.date().required(),
        salary: Joi.number().positive().required()
    });

    return schema.validate(teacher);
};

module.exports = { validateTeacher };