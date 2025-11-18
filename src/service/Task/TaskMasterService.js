
const { Op } = require("sequelize");
const TaskStatusMaster = require("../../module/task/TaskStatusMaster");

/**
 * Add new Task Status(es) with error collection
 * @param {Object|Array} data - Task status details (single object or array of objects)
 * @returns {Promise<Object>} { created: [], errors: [] }
 */
const addTaskStatusMaster = async (data) => {
  try {
    const statusesArray = Array.isArray(data) ? data : [data];

    const createdStatuses = [];
    const errors = [];

    for (const statusData of statusesArray) {
      const {
        status_name,
        status_code,
        description,
        order_no,
        is_initial = false,
        is_final = false,
        allowed_transitions,
        color_code,
        icon,
        meta_data,
      } = statusData;

      try {
        // ----------------- VALIDATION -----------------
        if (!status_name) throw new Error("Status name is required");
        if (!status_code) throw new Error("Status code is required");
        if (order_no === undefined || order_no === null) throw new Error("Order number is required");

        // Check uniqueness for status_name and status_code
        const existingStatus = await TaskStatusMaster.findOne({
          where: {
            [Op.or]: [{ status_name }, { status_code }],
          },
        });
        if (existingStatus) throw new Error(`Status name or status code already exists: ${status_name} / ${status_code}`);

        // Create TaskStatus
        const status = await TaskStatusMaster.create({
          status_name,
          status_code,
          description,
          order_no,
          is_initial,
          is_final,
          allowed_transitions,
          color_code,
          icon,
          meta_data,
        });

        createdStatuses.push(status);
      } catch (err) {
        errors.push({
          status_name: statusData.status_name || null,
          status_code: statusData.status_code || null,
          message: err.message,
        });
      }
    }

    return {
      created: createdStatuses,
      errors,
    };
  } catch (error) {
    throw error;
  }
};



/**
 * Get all Task Statuses with optional filters
 * @param {Object} filters - Optional filters for query
 * @returns {Promise<Array>} List of all task statuses
 */
const getAllStatusMaster = async (filters = {}) => {
  try {
    // Build dynamic where clause
    const whereClause = {};

    if (filters.status_id) whereClause.status_id = filters.status_id;
    if (filters.status_name) whereClause.status_name = { [Op.iLike]: `%${filters.status_name}%` };
    if (filters.status_code) whereClause.status_code = { [Op.iLike]: `%${filters.status_code}%` };
    if (filters.is_initial !== undefined) whereClause.is_initial = filters.is_initial;
    if (filters.is_final !== undefined) whereClause.is_final = filters.is_final;
    if (filters.is_active !== undefined) whereClause.is_active = filters.is_active;

    // You can add more filters as needed, e.g., order_no, color_code, etc.
    if (filters.order_no) whereClause.order_no = filters.order_no;

    const statuses = await TaskStatusMaster.findAll({
      where: whereClause,
      order: [["order_no", "ASC"]],
    });

    return statuses;
  } catch (error) {
    throw error;
  }
};

module.exports = {
  addTaskStatusMaster,
  getAllStatusMaster
};
