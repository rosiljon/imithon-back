module.exports = (sequelize, DataTypes) => {
    const Parent = sequelize.define("Parent", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        first_name: {
            type: DataTypes.STRING(50),
            allowNull: false
        },
        last_name: {
            type: DataTypes.STRING(50),
            allowNull: false
        },
        phone_number: {
            type: DataTypes.STRING(20),
            allowNull: false
        },
        workplace: {
            type: DataTypes.STRING(120),
            allowNull: true
        }
    });

    return Parent;
};