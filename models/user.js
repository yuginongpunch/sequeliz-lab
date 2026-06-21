const { DataTypes } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    username: { type: DataTypes.STRING, allowNull: false },
    password: { type: DataTypes.STRING, allowNull: false }, 
    email: { type: DataTypes.STRING },
    is_admin: { type: DataTypes.BOOLEAN, defaultValue: false }
  });
  return User;
};