const { DataTypes } = require('sequelize');
const sequelize = require('../config/config');
const Usuario = require('./usuarioModel');
const Desafio = require('./desafioModel');
const { Model } = require('sequelize');

const Progreso = sequelize.define('Progreso', {
  id_progreso: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  id_usuario: {
    type: DataTypes.INTEGER,
    references: {
      model: Usuario,
      key: 'id_usuario',
    },
  },
  id_desafio: {
    type: DataTypes.INTEGER,
    references: {
      model: Desafio,
      key: 'id_desafio',
    },
  },
  puntuacion: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  tiempo_invertido: {
    type: DataTypes.TIME,
    allowNull: false,
  },
}, {
  timestamps: false,
  tableName: 'Progreso',
});

if (Desafio && Desafio.prototype instanceof Model) {
  Progreso.belongsTo(Desafio, { foreignKey: 'id_desafio' });
}

if (Usuario && Usuario.prototype instanceof Model) {
  Progreso.belongsTo(Usuario, { foreignKey: 'id_usuario' });
  Usuario.hasMany(Progreso, { foreignKey: 'id_usuario' });
}

module.exports = Progreso;

