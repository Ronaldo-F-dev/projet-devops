const { Sequelize, DataTypes } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize(
  process.env.DATABASE_URL ||
    "postgresql://express_api:express_api@127.0.0.1:5432/express_api",
  { logging: false }
);

const Task = sequelize.define(
  "Task",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING(255), allowNull: false },
    done: { type: DataTypes.BOOLEAN, defaultValue: false, allowNull: false },
  },
  { tableName: "tasks", timestamps: false }
);

module.exports = { sequelize, Task };
