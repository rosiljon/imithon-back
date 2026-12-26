const Joi = require("joi");

const validateRoom = (room) => {
    const schema = Joi.object({
        building_id: Joi.number().integer().required(),
        room_number: Joi.string().min(1).max(10).required(),
        capacity: Joi.number().integer().positive().required(),
        room_type: Joi.string().min(1).max(20).required(),
        has_projector: Joi.boolean().required()
    });

    return schema.validate(room);
};

module.exports = { validateRoom };