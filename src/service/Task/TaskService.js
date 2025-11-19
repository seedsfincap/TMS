const TaskMaster = require("../../module/task/TaskMaster");
const TaskStatus = require("../../module/task/TaskStatusMaster");
const TeamUser = require("../../module/users/TeamUser");
const { createTaskHistory } = require("./TaskHistoryService");



/**
 * Create a new task
 */
const createNewTaskWithValidation = async (data) => {
  try {
    let {
      parent_task_id,
      title,
      description,
      requirement,
      current_status_id,
      priority,
      task_type,
      due_date,
      start_date,
      estimated_hours,
      actual_hours,
      completion_percentage,
      tags,
      is_recurring,
      recurrence_pattern,
      external_reference_id,
      external_system,
      created_by,
      meta_data,
    } = data;

    // ----------------- VALIDATION -----------------
    if (!title) throw new Error("Task title is mandatory");
    if (!description) throw new Error("Task description is mandatory");
    if (!requirement) throw new Error("Task requirement is mandatory");
    if (!current_status_id) throw new Error("Task current status is mandatory");
    if (!priority) throw new Error("Task priority is mandatory");
    if (!task_type) throw new Error("Task type is mandatory");
    if (!created_by) throw new Error("Task creator (created_by) is mandatory");

    const allowedPriorities = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];
    if (!allowedPriorities.includes(priority)) throw new Error(`Priority must be one of [${allowedPriorities.join(", ")}]`);

    if (parent_task_id) {
      const parentTask = await TaskMaster.findOne({ where: { task_id: parent_task_id } });
      if (!parentTask) throw new Error("Parent task not found");
    }

    const status = await TaskStatus.findOne({ where: { status_id: current_status_id } });
    if (!status) throw new Error("Invalid current status");

    const user = await TeamUser.findOne({ where: { team_user_id: created_by } });
    if (!user) throw new Error("Invalid creator user");

    if (start_date && due_date && new Date(start_date) > new Date(due_date)) throw new Error("Start date cannot be after due date");

    if (estimated_hours && isNaN(estimated_hours)) throw new Error("Estimated hours must be a number");
    if (actual_hours && isNaN(actual_hours)) throw new Error("Actual hours must be a number");
    if (completion_percentage && (isNaN(completion_percentage) || completion_percentage < 0 || completion_percentage > 100))
      throw new Error("Completion percentage must be a number between 0 and 100");

    if (tags && !Array.isArray(tags)) throw new Error("Tags must be an array of strings");

    if (is_recurring && !recurrence_pattern) throw new Error("Recurrence pattern is required for recurring tasks");

    // ----------------- CREATE TASK -----------------
    const newTask = await TaskMaster.create({
      parent_task_id,
      title,
      description,
      requirement,
      current_status_id,
      priority,
      task_type,
      due_date,
      start_date,
      estimated_hours,
      actual_hours,
      completion_percentage,
      tags,
      is_recurring,
      recurrence_pattern,
      external_reference_id,
      external_system,
      created_by,
      meta_data,
    });

    // ----------------- CREATE HISTORY -----------------
    await createTaskHistory({
      task_id: newTask.task_id,
      change_type: "CREATE",
      field_name: null,
      previous_value: null,
      new_value: null,
      previous_status_id: null,
      new_status_id: current_status_id,
      updated_by: created_by,
      remarks: "Task created",
      meta_data,
    });

    return newTask;
  } catch (error) {
    throw error;
  }
};

/**
 * Assign a task to a user
 */
const assignTask = async ({ task_id, assigned_to, updated_by }) => {
  try {
    const task = await TaskMaster.findOne({ where: { task_id } });
    if (!task) throw new Error("Task not found");

    const previous_assignee = task.assigned_to || null;

    task.assigned_to = assigned_to;
    await task.save();

    await createTaskHistory({
      task_id,
      change_type: "UPDATE",
      field_name: "assigned_to",
      previous_value: previous_assignee,
      new_value: assigned_to,
      updated_by,
      remarks: "Task assigned",
    });

    return task;
  } catch (error) {
    throw error;
  }
};

/**
 * Change task status
 */
const changeTaskStatus = async ({ task_id, new_status_id, updated_by }) => {
  try {
    const task = await TaskMaster.findOne({ where: { task_id } });
    if (!task) throw new Error("Task not found");

    const previous_status_id = task.current_status_id;
    task.current_status_id = new_status_id;
    await task.save();

    await createTaskHistory({
      task_id,
      change_type: "UPDATE",
      field_name: "current_status_id",
      previous_value: previous_status_id,
      new_value: new_status_id,
      previous_status_id,
      new_status_id,
      updated_by,
      remarks: "Status changed",
    });

    return task;
  } catch (error) {
    throw error;
  }
};

/**
 * Change task priority
 */
const changePriority = async ({ task_id, priority, updated_by }) => {
  try {
    const task = await TaskMaster.findOne({ where: { task_id } });
    if (!task) throw new Error("Task not found");

    const previous_priority = task.priority;
    task.priority = priority;
    await task.save();

    await createTaskHistory({
      task_id,
      change_type: "UPDATE",
      field_name: "priority",
      previous_value: previous_priority,
      new_value: priority,
      updated_by,
      remarks: "Priority changed",
    });

    return task;
  } catch (error) {
    throw error;
  }
};

/**
 * Update title and description
 */
const updateTaskTitleAndDescription = async ({ task_id, title, description, updated_by }) => {
  try {
    const task = await TaskMaster.findOne({ where: { task_id } });
    if (!task) throw new Error("Task not found");

    const previous_title = task.title;
    const previous_description = task.description;

    task.title = title;
    task.description = description;
    await task.save();

    await createTaskHistory({
      task_id,
      change_type: "UPDATE",
      field_name: "title",
      previous_value: previous_title,
      new_value: title,
      updated_by,
      remarks: "Title updated",
    });

    await createTaskHistory({
      task_id,
      change_type: "UPDATE",
      field_name: "description",
      previous_value: previous_description,
      new_value: description,
      updated_by,
      remarks: "Description updated",
    });

    return task;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a task with relations
 */
const getTask = async (task_id) => {
  try {
    const task = await TaskMaster.findOne({
      where: { task_id },
      include: [
        { model: TaskMaster, as: "parent" },
        { model: TaskMaster, as: "subtasks" },
        { model: TaskStatus, as: "status" },
      ],
    });
    if (!task) throw new Error("Task not found");

    return task;
  } catch (error) {
    throw error;
  }
};

module.exports = {
  createNewTaskWithValidation,
  assignTask,
  changeTaskStatus,
  changePriority,
  updateTaskTitleAndDescription,
  getTask,
};
