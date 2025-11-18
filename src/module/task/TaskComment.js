const { DataTypes } = require("sequelize");
const DATABASE = require("../../../config/DATABASE");
const TaskMaster = require("./TaskMaster");

const TaskComment = DATABASE.define("TaskComment", {
  comment_id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  task_id: { type: DataTypes.UUID },
  parent_comment_id: { type: DataTypes.UUID },
  comment_text: { type: DataTypes.TEXT, allowNull: false },
  comment_type: { type: DataTypes.ENUM("COMMENT", "NOTE", "QUESTION", "ANSWER"), defaultValue: "COMMENT" },
  is_internal: { type: DataTypes.BOOLEAN, defaultValue: false },
  mentioned_users: { type: DataTypes.ARRAY(DataTypes.UUID) },
  attachments: { type: DataTypes.ARRAY(DataTypes.UUID) },
  created_by: { type: DataTypes.UUID },
  created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  updated_at: { type: DataTypes.DATE },
  is_edited: { type: DataTypes.BOOLEAN, defaultValue: false },
  is_deleted: { type: DataTypes.BOOLEAN, defaultValue: false },
  deleted_at: { type: DataTypes.DATE },
  reactions: { type: DataTypes.JSONB },
  meta_data: { type: DataTypes.JSONB },
}, {
  tableName: "TaskComment",
  freezeTableName: true,
  timestamps: false,
});


TaskComment.belongsTo(TaskComment, { foreignKey: "parent_comment_id", as: "parent_comment" });
TaskComment.hasMany(TaskComment, { foreignKey: "parent_comment_id", as: "child_comments" });

TaskComment.belongsTo(TaskMaster, { foreignKey: "task_id", as: "task" });
TaskMaster.hasMany(TaskComment, { foreignKey: "task_id", as: "comments" });

module.exports = TaskComment;
