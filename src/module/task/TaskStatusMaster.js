const { DataTypes } = require("sequelize");
const DATABASE = require("../../../config/DATABASE");

const TaskStatusMaster = DATABASE.define(
  "TaskStatusMaster",
  {
    status_id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    status_name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },
    status_code: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    order_no: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    is_initial: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    is_final: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    allowed_transitions: {
      type: DataTypes.JSONB, // example: ["IN_PROGRESS", "ON_HOLD", "COMPLETED"]
      allowNull: true,
    },
    color_code: {
      type: DataTypes.STRING(7), // example: "#00FF00"
      allowNull: true,
    },
    icon: {
      type: DataTypes.STRING(50), // example: "check-circle"
      allowNull: true,
    },
    meta_data: {
      type: DataTypes.JSONB,
      allowNull: true,
    },
    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    updated_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    freezeTableName: true,
    timestamps: false,
    tableName: "TaskStatusMaster",
  }
);

module.exports = TaskStatusMaster;
