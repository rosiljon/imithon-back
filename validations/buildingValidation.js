const Joi = require("joi");

const validateBuilding = (building) => {
    const schema = Joi.object({
        name: Joi.string().min(1).max(80).required(),
        address: Joi.string().min(1).max(150).required(),
        floors: Joi.number().integer().positive().allow(null)
    });

    return schema.validate(building);
};

module.exports = { validateBuilding };