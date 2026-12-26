module.exports = (sequelize, DataTypes) => {
  const Faculty = sequelize.define("Faculty", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    dean_name: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    phone_number: {
      type: DataTypes.STRING(20),
      allowNull: false
    },
    founded_year: {
      type: DataTypes.INTEGER,
      allowNull: true
    }
  });

  return Faculty;
};