module.exports = (sequelize, DataTypes) => {
    const Assignment = sequelize.define("Assignment", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        offering_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        title: {
            type: DataTypes.STRING(150),
            allowNull: false
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        deadline: {
            type: DataTypes.DATE,
            allowNull: false
        },
        max_score: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    }, {
        tableName: "assignments",
        timestamps: false
    });

    Assignment.associate = (models) => {
        Assignment.belongsTo(models.CourseOffering, {
            foreignKey: "offering_id",
            as: "offering"
        });
    };

    return Assignment;
};