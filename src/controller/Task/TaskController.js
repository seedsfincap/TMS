const {
  createNewTaskWithValidation,
  assignTask,
  changeTaskStatus,
  changePriority,
  updateTaskTitleAndDescription,
  getTask,
} = require("../../service/Task/TaskService");

const { successResponse } = require("../../utils/responseHandler");
const { StatusCodes } = require("http-status-codes");


// Create New Task
let createNewTaskWithValidationHandler = async (req, res, next) => {
  try {
    let data = req.body;
    let task = await createNewTaskWithValidation(data);
    return successResponse(res, "Task created successfully", task, StatusCodes.CREATED);
  } catch (error) {
    next(error);
  }
};


// Assign Task to User
let assignTaskHandler = async (req, res, next) => {
  try {
    let data = req.body;   // task_id, user_id
    let assigned = await assignTask(data);
    return successResponse(res, "Task assigned successfully", assigned, StatusCodes.OK);
  } catch (error) {
    next(error);
  }
};


// Change Task Status
let changeTaskStatusHandler = async (req, res, next) => {
  try {
    let data = req.body;   // task_id, new_status
    let updated = await changeTaskStatus(data);
    return successResponse(res, "Task status updated", updated, StatusCodes.OK);
  } catch (error) {
    next(error);
  }
};


// Change Priority
let changePriorityHandler = async (req, res, next) => {
  try {
    let data = req.body;   // task_id, priority
    let updated = await changePriority(data);
    return successResponse(res, "Task priority updated", updated, StatusCodes.OK);
  } catch (error) {
    next(error);
  }
};


// Update Task Title + Description
let updateTaskTitleAndDescriptionHandler = async (req, res, next) => {
  try {
    let data = req.body;  // task_id, title, description
    let updated = await updateTaskTitleAndDescription(data);
    return successResponse(res, "Task details updated", updated, StatusCodes.OK);
  } catch (error) {
    next(error);
  }
};


// Get Task By ID
let getTaskHandler = async (req, res, next) => {
  try {
    let { task_id } = req.params;
    let task = await getTask(task_id);
    return successResponse(res, "Task retrieved successfully", task, StatusCodes.OK);
  } catch (error) {
    next(error);
  }
};


module.exports = {
  createNewTaskWithValidationHandler,
  assignTaskHandler,
  changeTaskStatusHandler,
  changePriorityHandler,
  updateTaskTitleAndDescriptionHandler,
  getTaskHandler,
};
