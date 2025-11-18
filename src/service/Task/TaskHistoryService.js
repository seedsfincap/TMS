const TaskHistory = require("../../module/task/TaskHistory");
const TaskMaster = require("../../module/task/TaskMaster");

/**
 * Create a new Task History record
 * @param {Object} data - Task history details
 * @returns {Promise<Object>} Created task history record
 */
async function createTaskHistory(data) {
  try {
    const {
      task_id,
      change_type,
      field_name,
      previous_value,
      new_value,
      previous_status_id,
      new_status_id,
      updated_by,
      remarks,
      meta_data
    } = data;

    if (!task_id) throw new Error("task_id is required");

    const history = await TaskHistory.create({
      task_id,
      change_type,
      field_name,
      previous_value,
      new_value,
      previous_status_id,
      new_status_id,
      updated_by,
      remarks,
      meta_data
    });

    return history;
  } catch (error) {
    console.error("Error in createTaskHistory:", error);
    throw error;
  }
}

/**
 * Get task history by task_id
 * @param {string} task_id - UUID of the task
 * @returns {Promise<Array>} Task history records
 */
async function getTaskHistory(task_id) {
  try {
    if (!task_id) throw new Error("task_id is required");

    const historyList = await TaskHistory.findAll({
      where: { task_id },
    //   include: [
    //     {
    //       model: TaskMaster,
    //       as: "task",
    //       attributes: ["task_id", "task_name", "task_description", "status_id"]
    //     }
    //   ],
      order: [["updated_at", "DESC"]]
    });

    return historyList;
  } catch (error) {
    console.error("Error in getTaskHistory:", error);
    throw error;
  }
}

module.exports = {
  createTaskHistory,
  getTaskHistory
};
