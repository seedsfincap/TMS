// controller/User/UserController.js
const { StatusCodes } = require("http-status-codes");
const boom = require("boom");

const {
  createNewTeamMasterEntry,
  createTeamUser,
  getAllTeamMaster,
  getAllTeamUser,
  getUserProfile,
  updateUser,
} = require("../../service/User/UserService");
const { buildPagination } = require("../../utils/pagination");


const success = (res, message, data = null, code = StatusCodes.OK, meta = null) => {
  const payload = { success: true, message };
  if (data !== null) payload.data = data;
  if (meta !== null) payload.meta = meta;
  return res.status(code).json(payload);
};

const fail = (next, error) => {
  return next(error || boom.badImplementation("Unknown error"));
};

let createNewTeamMasterEntryHandler = async (req, res, next) => {
  try {
    const payload = req.body;
    const team = await createNewTeamMasterEntry(payload);
    return success(res, "Team created successfully", team, StatusCodes.CREATED);
  } catch (error) {
    return fail(next, error);
  }
};

let createTeamUserHandler = async (req, res, next) => {
  try {

    const payload = req.body;
    
    const teamUser = await createTeamUser(payload);
    return success(res, "Team user created successfully", teamUser, StatusCodes.CREATED);
  } catch (error) {
    return fail(next, error);
  }
};

let getAllTeamMasterHandler = async (req, res, next) => {
  try {
    const q = req.query || {};
    const { page, limit, offset } = buildPagination(q.page, q.limit);
    const result = await getAllTeamMaster({
      q: q.q,
      department: q.department,
      is_active: q.is_active,
      sort_by: q.sort_by,
      sort_order: q.sort_order,
      limit,
      offset,
      page,
    });
    return success(res, "Teams fetched successfully", result.rows, StatusCodes.OK, result.meta);
  } catch (error) {
    return fail(next, error);
  }
};

let getAllTeamUserHandler = async (req, res, next) => {
  try {
    const q = req.query || {};
    const { page, limit, offset } = buildPagination(q.page, q.limit);
    const result = await getAllTeamUser({
      team_id: q.team_id,
      role: q.role,
      q: q.q,
      limit,
      offset,
      page,
    });
    return success(res, "Team users fetched successfully", result.rows, StatusCodes.OK, result.meta);
  } catch (error) {
    return fail(next, error);
  }
};

let getUserProfileHandler = async (req, res, next) => {
  try {
    const { team_user_id } = req.params;
    if (!team_user_id) return next(boom.badRequest("team_user_id is required"));
    const user = await getUserProfile(team_user_id);
    return success(res, "User profile fetched successfully", user);
  } catch (error) {
    return fail(next, error);
  }
};

let updateUserHandler = async (req, res, next) => {
  try {
    const { team_user_id } = req.params;
    if (!team_user_id) return next(boom.badRequest("team_user_id is required"));
    const data = req.body;
    const updated = await updateUser(team_user_id, data);
    return success(res, "User updated successfully", updated);
  } catch (error) {
    return fail(next, error);
  }
};

module.exports = {
  createNewTeamMasterEntryHandler,
  createTeamUserHandler,
  getAllTeamMasterHandler,
  getAllTeamUserHandler,
  getUserProfileHandler,
  updateUserHandler,
};
