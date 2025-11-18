const { DataTypes } = require("sequelize");
const DATABASE = require("../../../config/DATABASE");
const TeamMaster = require("../users/TeamMaster");
const TaskStatus = require("./TaskStatusMaster");
const TeamUser = require("../users/TeamUser");


const TaskMaster = DATABASE.define("TaskMaster", {
  task_id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  external_task_id: { type: DataTypes.STRING(100) },
  parent_task_id: { type: DataTypes.UUID, references: { model: "TaskMaster", key: "task_id" } },
  title: { type: DataTypes.STRING(500), allowNull: false },
  description: { type: DataTypes.TEXT },
  requirement: { type: DataTypes.JSONB },
  current_status_id: { type: DataTypes.UUID, references: { model: TaskStatus, key: "status_id" } },
  priority: { type: DataTypes.ENUM("LOW", "MEDIUM", "HIGH", "CRITICAL"), defaultValue: "MEDIUM" },
  task_type: { type: DataTypes.STRING(50) },
  due_date: { type: DataTypes.DATE },
  start_date: { type: DataTypes.DATE },
  estimated_hours: { type: DataTypes.DECIMAL(10, 2) },
  actual_hours: { type: DataTypes.DECIMAL(10, 2) },
  completion_percentage: { type: DataTypes.INTEGER, defaultValue: 0 },
  tags: { type: DataTypes.ARRAY(DataTypes.TEXT) },
  is_recurring: { type: DataTypes.BOOLEAN, defaultValue: false },
  recurrence_pattern: { type: DataTypes.JSONB },
  external_reference_id: { type: DataTypes.STRING(100) },
  external_system: { type: DataTypes.STRING(50) },
  created_by: { type: DataTypes.UUID, references: { model: TeamUser, key: "team_user_id" } },
  created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  updated_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  deleted_at: { type: DataTypes.DATE },
  meta_data: { type: DataTypes.JSONB },
}, {
  tableName: "TaskMaster",
  freezeTableName: true,
  timestamps: false,
});

TaskMaster.belongsTo(TeamMaster, { foreignKey: "created_by", as: "creator" });
TaskMaster.belongsTo(TaskStatus, { foreignKey: "current_status_id", as: "status" });
TaskMaster.belongsTo(TaskMaster, { foreignKey: "parent_task_id", as: "parent" });
TaskMaster.hasMany(TaskMaster, { foreignKey: "parent_task_id", as: "subtasks" });

module.exports = TaskMaster;
