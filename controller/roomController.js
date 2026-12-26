const { Room } = require("../model");
const { validateRoom } = require("../validations/roomValidation");
const { Op } = require("sequelize");

exports.createRoom = async (req, res) => {
    const { error } = validateRoom(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const room = await Room.create(req.body);
        res.status(201).send(room);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getRooms = async (req, res) => {
    try {
        const rooms = await Room.findAll();
        res.status(200).send(rooms);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getRoomById = async (req, res) => {
    try {
        const room = await Room.findByPk(req.params.id);
        if (!room) return res.status(404).send("Room not found");

        res.status(200).send(room);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateRoom = async (req, res) => {
    const { error } = validateRoom(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const room = await Room.findByPk(req.params.id);
        if (!room) return res.status(404).send("Room not found");

        await room.update(req.body);
        res.status(200).send(room);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteRoom = async (req, res) => {
    try {
        const room = await Room.findByPk(req.params.id);
        if (!room) return res.status(404).send("Room not found");

        const roomData = room.toJSON();
        await room.destroy();

        res.status(200).send(roomData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.searchRooms = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const rooms = await Room.findAll({
            where: {
                [Op.or]: [
                    { room_number: { [Op.iLike]: `%${query}%` } },
                    { room_type: { [Op.iLike]: `%${query}%` } }
                ]
            }
        });

        res.status(200).send(rooms);
    } catch (error) {
        res.status(500).send(error.message);
    }
};