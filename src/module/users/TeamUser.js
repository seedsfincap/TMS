const { DataTypes } = require("sequelize");
const DATABASE = require("../../../config/DATABASE");
const TeamMaster = require("./TeamMaster");

const TeamUser = DATABASE.define("TeamUser", {
  team_user_id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  team_id: { type: DataTypes.UUID, allowNull: false },
  role: { type: DataTypes.ENUM("LEAD", "CO_LEAD", "MEMBER", "OBSERVER", "ADMIN") },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
  can_assign_tasks: { type: DataTypes.BOOLEAN, defaultValue: false },
  can_approve_tasks: { type: DataTypes.BOOLEAN, defaultValue: false },
  max_task_capacity: { type: DataTypes.INTEGER },
  current_task_count: { type: DataTypes.INTEGER, defaultValue: 0 },
  joined_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  left_at: { type: DataTypes.DATE },
  added_by: { type: DataTypes.UUID },
  meta_data: { type: DataTypes.JSONB },
}, {
  tableName: "TeamUser",
  freezeTableName: true,
  timestamps: false,
  indexes: [{ fields: ["team_id", "team_user_id"], unique: true }],
});


TeamUser.belongsTo(TeamMaster, { foreignKey: "team_id", as: "team" });
TeamUser.belongsTo(TeamUser, { foreignKey: "team_user_id", as: "user" });

module.exports = TeamUser;
