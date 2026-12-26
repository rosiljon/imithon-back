module.exports = (sequelize, DataTypes) => {
  const Building = sequelize.define("Building", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING(80),
      allowNull: false
    },
    address: {
      type: DataTypes.STRING(150),
      allowNull: false
    },
    floors: {
      type: DataTypes.INTEGER,
      allowNull: true
    }
  });

  return Building;
};  