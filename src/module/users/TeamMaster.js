const { DataTypes } = require("sequelize");
const DATABASE = require("../../../config/DATABASE");

const TeamMaster = DATABASE.define("TeamMaster", {
  team_id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  team_name: { type: DataTypes.STRING(200), allowNull: false },
  team_code: { type: DataTypes.STRING(50), unique: true },
  description: { type: DataTypes.TEXT },
  parent_team_id: { type: DataTypes.UUID },
  email: { type: DataTypes.STRING(255) },
  department: { type: DataTypes.STRING(100) },
  location: { type: DataTypes.STRING(200) },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
  max_capacity: { type: DataTypes.INTEGER },
  current_workload: { type: DataTypes.INTEGER, defaultValue: 0 },
  meta_data: { type: DataTypes.JSONB },
  created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  updated_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
}, {
  tableName: "TeamMaster",
  freezeTableName: true,
  timestamps: false,
});

module.exports = TeamMaster;
