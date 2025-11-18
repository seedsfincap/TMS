const { DataTypes } = require("sequelize");
const DATABASE = require("../../../config/DATABASE");
const TeamUser = require("../users/TeamUser");
const TaskMaster = require("./TaskMaster");

const TaskAssign = DATABASE.define("TaskAssign", {
  task_assign_id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  task_id: { type: DataTypes.UUID, allowNull: false },
  assignment_type: { type: DataTypes.ENUM("SINGLE", "TEAM", "MULTI_USER"), allowNull: false },
  team_id: { type: DataTypes.UUID },
  team_user_id: { type: DataTypes.UUID },
  assigned_by: { type: DataTypes.UUID, allowNull: false },
  assignment_reason: { type: DataTypes.TEXT },
  expected_completion_date: { type: DataTypes.DATE },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
  acceptance_status: { type: DataTypes.ENUM("PENDING", "ACCEPTED", "REJECTED"), defaultValue: "PENDING" },
  accepted_at: { type: DataTypes.DATE },
  assigned_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  completed_at: { type: DataTypes.DATE },
  meta_data: { type: DataTypes.JSONB },
}, {
  tableName: "TaskAssign",
  freezeTableName: true,
  timestamps: false,
});


TaskAssign.belongsTo(TaskMaster, { foreignKey: "task_id", as: "task" });
TaskAssign.belongsTo(TaskMaster, { foreignKey: "team_id", as: "team" });
TaskAssign.belongsTo(TeamUser, { foreignKey: "team_user_id", as: "user" });
TaskAssign.belongsTo(TeamUser, { foreignKey: "assigned_by", as: "assigned_by_user" });

module.exports = TaskAssign;


