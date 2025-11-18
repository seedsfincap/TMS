const { StatusCodes } = require("http-status-codes");
const {  addTaskStatusMaster, getAllStatusMaster } = require("../../service/Task/TaskMasterService");
const { successResponse } = require("../../utils/responseHandler");



let addTaskStatusMasterHandler = async(req, res, next) => {
    try {
        let data = req.body;
        let taskStatus = await addTaskStatusMaster(data);
        return successResponse(res, "Task status added successfully", taskStatus, StatusCodes.CREATED);
    } catch (error) {
        next(error);
    }
}



const getAllStatusMasterHandler = async (req, res, next) => {
  try {
    // Use query params for optional filters
    const filters = req.query || {};

    const taskStatuses = await getAllStatusMaster(filters);

    return successResponse(
      res,
      "Task statuses fetched successfully",
      taskStatuses,
      StatusCodes.OK
    );
  } catch (error) {
    next(error);
  }
};



module.exports = {
    addTaskStatusMasterHandler,
    getAllStatusMasterHandler
}