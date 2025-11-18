const { DataTypes } = require("sequelize");
const DATABASE = require("../../../config/DATABASE");
const TaskMaster = require("./TaskMaster");

const TaskDependency = DATABASE.define("TaskDependency", {
  dependency_id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  task_id: { type: DataTypes.UUID, allowNull: false },
  depends_on_task_id: { type: DataTypes.UUID, allowNull: false },
  dependency_type: { type: DataTypes.ENUM("BLOCKS", "BLOCKED_BY", "RELATED", "DUPLICATES", "PARENT_OF") },
  created_by: { type: DataTypes.UUID },
  created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  meta_data: { type: DataTypes.JSONB },
}, {
  tableName: "TaskDependency",
  freezeTableName: true,
  timestamps: false,
  indexes: [{ unique: true, fields: ["task_id", "depends_on_task_id"] }],
});


TaskDependency.belongsTo(TaskMaster, { foreignKey: "task_id", as: "task" });
TaskDependency.belongsTo(TaskMaster, { foreignKey: "depends_on_task_id", as: "depends_on_task" });

module.exports = TaskDependency;
