const Joi = require("joi");

const validateLibraryBook = (libraryBook) => {
    const schema = Joi.object({
        title: Joi.string().min(1).max(200).required(),
        author: Joi.string().min(1).max(120).required(),
        isbn: Joi.string().max(20),
        published_year: Joi.number().integer(),
        copies_total: Joi.number().integer().min(0).required()
    });

    return schema.validate(libraryBook);
};

module.exports = { validateLibraryBook };