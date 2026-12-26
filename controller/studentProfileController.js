const { StudentProfile } = require("../model");
const { validateStudentProfile } = require("../validations/studentProfileValidation");
const { Op } = require("sequelize");

exports.createStudentProfile = async (req, res) => {
    const { error } = validateStudentProfile(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const studentProfile = await StudentProfile.create(req.body);
        res.status(201).send(studentProfile);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getStudentProfiles = async (req, res) => {
    try {
        const studentProfiles = await StudentProfile.findAll();
        res.status(200).send(studentProfiles);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getStudentProfileById = async (req, res) => {
    try {
        const studentProfile = await StudentProfile.findByPk(req.params.id);
        if (!studentProfile) return res.status(404).send("Student profile not found");

        res.status(200).send(studentProfile);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateStudentProfile = async (req, res) => {
    const { error } = validateStudentProfile(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const studentProfile = await StudentProfile.findByPk(req.params.id);
        if (!studentProfile) return res.status(404).send("Student profile not found");

        await studentProfile.update(req.body);
        res.status(200).send(studentProfile);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteStudentProfile = async (req, res) => {
    try {
        const studentProfile = await StudentProfile.findByPk(req.params.id);
        if (!studentProfile) return res.status(404).send("Student profile not found");

        const studentProfileData = studentProfile.toJSON();
        await studentProfile.destroy();

        res.status(200).send(studentProfileData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.searchStudentProfiles = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const studentProfiles = await StudentProfile.findAll({
            where: {
                [Op.or]: [
                    { passport_series: { [Op.iLike]: `%${query}%` } },
                    { home_address: { [Op.iLike]: `%${query}%` } },
                    { city: { [Op.iLike]: `%${query}%` } },
                    { photo_url: { [Op.iLike]: `%${query}%` } }
                ]
            }
        });

        res.status(200).send(studentProfiles);
    } catch (error) {
        res.status(500).send(error.message);
    }
};