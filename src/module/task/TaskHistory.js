const { DataTypes } = require("sequelize");
const DATABASE = require("../../../config/DATABASE");
const TaskMaster = require("./TaskMaster");


const TaskHistory = DATABASE.define("TaskHistory", {
  history_id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  task_id: { type: DataTypes.UUID },
  change_type: { type: DataTypes.STRING(50) },
  field_name: { type: DataTypes.STRING(100) },
  previous_value: { type: DataTypes.JSONB },
  new_value: { type: DataTypes.JSONB },
  previous_status_id: { type: DataTypes.UUID },
  new_status_id: { type: DataTypes.UUID },
  updated_by: { type: DataTypes.UUID },
  updated_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  remarks: { type: DataTypes.TEXT },
  meta_data: { type: DataTypes.JSONB },
}, {
  tableName: "TaskHistory",
  freezeTableName: true,
  timestamps: false,
});


TaskHistory.belongsTo(TaskMaster, { foreignKey: "task_id", as: "task" });
TaskMaster.hasMany(TaskHistory, { foreignKey: "task_id", as: "history" });

module.exports = TaskHistory;
