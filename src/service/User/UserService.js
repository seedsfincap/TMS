const TeamMaster = require("../../module/users/TeamMaster");
const TeamUser = require("../../module/users/TeamUser");

/**
 * Create a new TeamMaster entry
 */
const createNewTeamMasterEntry = async (data) => {
  try {
    const { team_name, team_code, description, parent_team_id, email, department, location, max_capacity, meta_data } = data;

    if (!team_name) throw new Error("Team name is required");

    // Check for unique team_code if provided
    if (team_code) {
      const existingTeam = await TeamMaster.findOne({ where: { team_code } });
      if (existingTeam) throw new Error("Team code already exists");
    }

    const team = await TeamMaster.create({
      team_name,
      team_code,
      description,
      parent_team_id,
      email,
      department,
      location,
      max_capacity,
      meta_data,
    });

    return team;
  } catch (error) {
    throw error;
  }
};

/**
 * Get all TeamMaster entries
 */
const getAllTeamMaster = async () => {
  try {
    const teams = await TeamMaster.findAll({
      where: { is_active: true },
      order: [["team_name", "ASC"]],
    });
    return teams;
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new TeamUser
 */
const createTeamUser = async (data) => {
  try {
    const { team_id, role, can_assign_tasks, can_approve_tasks, max_task_capacity, added_by, meta_data } = data;

    if (!team_id) throw new Error("team_id is required");
    if (!role) throw new Error("role is required");

    // Validate role enum
    const allowedRoles = ["LEAD", "CO_LEAD", "MEMBER", "OBSERVER", "ADMIN"];
    if (!allowedRoles.includes(role)) throw new Error(`Role must be one of [${allowedRoles.join(", ")}]`);

    // Validate team exists
    const team = await TeamMaster.findOne({ where: { team_id } });
    if (!team) throw new Error("Team not found");

    const teamUser = await TeamUser.create({
      team_id,
      role,
      can_assign_tasks: can_assign_tasks || false,
      can_approve_tasks: can_approve_tasks || false,
      max_task_capacity,
      added_by,
      meta_data,
    });

    return teamUser;
  } catch (error) {
    throw error;
  }
};

/**
 * Get all TeamUsers
 */
const getAllTeamUser = async () => {
  try {
    const users = await TeamUser.findAll({
      where: { is_active: true },
      include: [{ model: TeamMaster, as: "team" }],
      order: [["joined_at", "DESC"]],
    });
    return users;
  } catch (error) {
    throw error;
  }
};

/**
 * Get a user profile by team_user_id
 */
const getUserProfile = async (team_user_id) => {
  try {
    if (!team_user_id) throw new Error("team_user_id is required");

    const user = await TeamUser.findOne({
      where: { team_user_id, is_active: true },
      include: [{ model: TeamMaster, as: "team" }],
    });

    if (!user) throw new Error("User not found");

    return user;
  } catch (error) {
    throw error;
  }
};

/**
 * Update a TeamUser
 */
const updateUser = async (team_user_id, data) => {
  try {
    if (!team_user_id) throw new Error("team_user_id is required");

    const user = await TeamUser.findOne({ where: { team_user_id } });
    if (!user) throw new Error("User not found");

    const allowedFields = [
      "role",
      "is_active",
      "can_assign_tasks",
      "can_approve_tasks",
      "max_task_capacity",
      "left_at",
      "meta_data",
    ];

    allowedFields.forEach((field) => {
      if (data[field] !== undefined) {
        user[field] = data[field];
      }
    });

    // Validate role if provided
    if (data.role) {
      const allowedRoles = ["LEAD", "CO_LEAD", "MEMBER", "OBSERVER", "ADMIN"];
      if (!allowedRoles.includes(data.role)) throw new Error(`Role must be one of [${allowedRoles.join(", ")}]`);
    }

    await user.save();

    return user;
  } catch (error) {
    throw error;
  }
};

module.exports = {
  createNewTeamMasterEntry,
  getAllTeamMaster,
  createTeamUser,
  getAllTeamUser,
  getUserProfile,
  updateUser,
};
