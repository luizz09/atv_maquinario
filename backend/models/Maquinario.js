const {DataTypes} = require('sequelize')
const db = require('../db/conn')
const Maquinario = db.define('maquinario',{
    codigo:{
        primaryKey: true,
        type: DataTypes.INTEGER,
        autoIncrement: true
    },
    nome:{
        type: DataTypes.STRING,
        allowNull: false
    },
    marca:{
        type: DataTypes.STRING,
        allowNull: false
    },
    porte:{
        type: DataTypes.STRING,
        allowNull: false
    },
    ano:{
        type: DataTypes.INTEGER,
        allowNull: false
    },
    precoCusto:{
        type: DataTypes.FLOAT,
        allowNull: false
    },
    precoFinal:{
        type: DataTypes.FLOAT,
        allowNull: false
    }
}, {
    timestamps: false
})

module.exports = Maquinario