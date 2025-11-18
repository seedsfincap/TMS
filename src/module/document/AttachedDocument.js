const { DataTypes } = require("sequelize");
const DATABASE = require("../../../config/DATABASE");

const AttachedDocument = DATABASE.define("AttachedDocument", {
  document_id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  file_name: { type: DataTypes.STRING(500), allowNull: false },
  file_path: { type: DataTypes.TEXT, allowNull: false },
  file_size: { type: DataTypes.BIGINT },
  file_type: { type: DataTypes.STRING(100) },
  mime_type: { type: DataTypes.STRING(100) },
  file_hash: { type: DataTypes.STRING(64) },
  version: { type: DataTypes.INTEGER, defaultValue: 1 },
  previous_version_id: { type: DataTypes.UUID },
  is_current_version: { type: DataTypes.BOOLEAN, defaultValue: true },
  task_id: { type: DataTypes.UUID },
  action_id: { type: DataTypes.UUID },
  uploaded_by: { type: DataTypes.UUID },
  uploaded_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  scan_status: { type: DataTypes.ENUM("PENDING", "CLEAN", "INFECTED", "FAILED"), defaultValue: "PENDING" },
  scan_details: { type: DataTypes.JSONB },
  access_level: { type: DataTypes.ENUM("TASK", "TEAM", "PRIVATE", "PUBLIC"), defaultValue: "TASK" },
  expiry_date: { type: DataTypes.DATE },
  download_count: { type: DataTypes.INTEGER, defaultValue: 0 },
  is_deleted: { type: DataTypes.BOOLEAN, defaultValue: false },
  deleted_at: { type: DataTypes.DATE },
  deleted_by: { type: DataTypes.UUID },
  meta_data: { type: DataTypes.JSONB },
}, {
  tableName: "AttachedDocument",
  freezeTableName: true,
  timestamps: false,
});

module.exports = AttachedDocument;
