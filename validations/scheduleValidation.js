const Joi = require("joi");

const validateSchedule = (schedule) => {
    const schema = Joi.object({
        offering_id: Joi.number().integer().required(),
        room_id: Joi.number().integer().required(),
        week_day: Joi.number().integer().min(1).max(7).required(),
        start_time: Joi.string().required(),
        end_time: Joi.string().required()
    });

    return schema.validate(schedule);
};

module.exports = { validateSchedule };