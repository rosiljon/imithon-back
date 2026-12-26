const Joi = require("joi");

const validateBookLoan = (bookLoan) => {
    const schema = Joi.object({
        book_id: Joi.number().integer().required(),
        student_id: Joi.number().integer().required(),
        borrowed_at: Joi.date().required(),
        due_date: Joi.date().required(),
        returned_at: Joi.date().allow(null)
    });

    return schema.validate(bookLoan);
};

module.exports = { validateBookLoan };