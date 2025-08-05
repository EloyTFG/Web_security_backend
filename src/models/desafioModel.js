const { DataTypes } = require('sequelize');
const sequelize = require('../config/config');

const Desafio = sequelize.define('Desafio', {
  id_desafio: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  descripcion_desafio: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  solucion_desafio: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  nivel_dificultad: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  id_fase: {
    type: DataTypes.INTEGER,
    references: {
      model: 'Fase',
      key: 'id_fase',
    },
    allowNull: false,
  },
}, {
  timestamps: false,
  tableName: 'Desafio',
});

module.exports = Desafio;

