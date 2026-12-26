const Joi = require("joi");

const validateLesson = (lesson) => {
    const schema = Joi.object({
        offering_id: Joi.number().integer().required(),
        room_id: Joi.number().integer().required(),
        lesson_date: Joi.date().required(),
        topic: Joi.string().min(1).max(200).required(),
        lesson_type: Joi.string().min(1).max(20).required()
    });

    return schema.validate(lesson);
};

module.exports = { validateLesson };