
const Joi = require("joi");

const validateDepartment = (department) => {
    const schema = Joi.object({
        faculty_id: Joi.number().integer().positive().required(),
        name: Joi.string().min(1).max(100).required(),
        phone_number: Joi.string().max(20)
    });

    return schema.validate(department);
};

module.exports = { validateDepartment };
