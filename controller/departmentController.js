const { Department, Faculty } = require("../model");
const { validateDepartment } = require("../validations/departmentValidation.js");
const { Op } = require("sequelize");

const departmentInclude = [{
    model: Faculty,
    as: "faculty"
}];

exports.createDepartment = async (req, res) => {
    const { error } = validateDepartment(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const faculty = await Faculty.findByPk(req.body.faculty_id);
        if (!faculty) return res.status(404).send("Faculty not found");

        const department = await Department.create(req.body);
        res.status(201).send(department);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getDepartments = async (req, res) => {
    try {
        const departments = await Department.findAll({
            include: departmentInclude
        });
        res.status(200).send(departments);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getDepartmentById = async (req, res) => {
    try {
        const department = await Department.findByPk(req.params.id, {
            include: departmentInclude
        });

        if (!department) return res.status(404).send("Department not found");

        res.status(200).send(department);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateDepartment = async (req, res) => {
    const { error } = validateDepartment(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const department = await Department.findByPk(req.params.id);
        if (!department) return res.status(404).send("Department not found");

        const faculty = await Faculty.findByPk(req.body.faculty_id);
        if (!faculty) return res.status(404).send("Faculty not found");

        await department.update(req.body);

        res.status(200).send(await Department.findByPk(department.id, {
            include: departmentInclude
        }));
    } catch (error) {
        res.status(500).send(error.message);
    }
};


exports.deleteDepartment = async (req, res) => {
    try {
        const department = await Depar
        tment.findByPk(req.params.id, {
            include: departmentInclude
        });

        if (!department) return res.status(404).send("Department not found");

        const departmentData = department.toJSON();
        await department.destroy();

        res.status(200).send(departmentData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.searchDepartments = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const departments = await Department.findAll({
            where: {
                [Op.or]: [
                    { name: { [Op.iLike]: `%${query}%` } },
                    { phone_number: { [Op.iLike]: `%${query}%` } }
                ]
            },
            include: departmentInclude
        });

        res.status(200).send(departments);
    } catch (error) {
        res.status(500).send(error.message);
    }
};