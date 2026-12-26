const { Building } = require("../model");
const { validateBuilding } = require("../validations/buildingValidation");
const { Op } = require("sequelize");

exports.createBuilding = async (req, res) => {
    const { error } = validateBuilding(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const building = await Building.create(req.body);
        res.status(201).send(building);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getBuildings = async (req, res) => {
    try {
        const buildings = await Building.findAll();
        res.status(200).send(buildings);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getBuildingById = async (req, res) => {
    try {
        const building = await Building.findByPk(req.params.id);
        if (!building) return res.status(404).send("Building not found");

        res.status(200).send(building);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateBuilding = async (req, res) => {
    const { error } = validateBuilding(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const building = await Building.findByPk(req.params.id);
        if (!building) return res.status(404).send("Building not found");

        await building.update(req.body);
        res.status(200).send(building);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteBuilding = async (req, res) => {
    try {
        const building = await Building.findByPk(req.params.id);
        if (!building) return res.status(404).send("Building not found");

        const buildingData = building.toJSON();
        await building.destroy();

        res.status(200).send(buildingData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.searchBuildings = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const buildings = await Building.findAll({
            where: {
                [Op.or]: [
                    { name: { [Op.iLike]: `%${query}%` } },
                    { address: { [Op.iLike]: `%${query}%` } }
                ]
            }
        });

        res.status(200).send(buildings);
    } catch (error) {
        res.status(500).send(error.message);
    }
};