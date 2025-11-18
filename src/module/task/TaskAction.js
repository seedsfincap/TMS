const { DataTypes } = require("sequelize");
const DATABASE = require("../../../config/DATABASE");
const TaskMaster = require("./TaskMaster");
const TaskAssign = require("./TaskAssign");

const TaskAction = DATABASE.define("TaskAction", {
  action_id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  task_id: { type: DataTypes.UUID, allowNull: false },
  task_assign_id: { type: DataTypes.UUID },
  action_type: { 
    type: DataTypes.ENUM("CREATE", "UPDATE", "COMMENT", "STATUS_CHANGE", "DOCUMENT_UPLOAD", "DOCUMENT_DELETE", "REASSIGN", "PRIORITY_CHANGE", "DUE_DATE_CHANGE", "MENTION", "LINK_TASK", "UNLINK_TASK", "DUPLICATE", "ARCHIVE")
  },
  summary: { type: DataTypes.TEXT, allowNull: false },
  remarks: { type: DataTypes.TEXT },
  previous_value: { type: DataTypes.JSONB },
  new_value: { type: DataTypes.JSONB },
  attached_document_ids: { type: DataTypes.ARRAY(DataTypes.UUID) },
  mentioned_user_ids: { type: DataTypes.ARRAY(DataTypes.UUID) },
  is_internal: { type: DataTypes.BOOLEAN, defaultValue: false },
  performed_by: { type: DataTypes.UUID },
  performed_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  ip_address: { type: DataTypes.STRING },
  user_agent: { type: DataTypes.TEXT },
  meta_data: { type: DataTypes.JSONB },
}, {
  tableName: "TaskAction",
  freezeTableName: true,
  timestamps: false,
});


TaskAction.belongsTo(TaskAction, { foreignKey: "parent_action_id", as: "parent_action" });
TaskAction.hasMany(TaskAction, { foreignKey: "parent_action_id", as: "child_actions" });
TaskAction.belongsTo(TaskMaster, { foreignKey: "task_id", as: "task" });
TaskAction.belongsTo(TaskAssign, { foreignKey: "task_assign_id", as: "task_assign" });

module.exports = TaskAction;
