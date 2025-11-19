// service/User/UserService.js
const { Op } = require("sequelize");
const TeamMaster = require("../../module/users/TeamMaster");
const TeamUser = require("../../module/users/TeamUser");

const DEFAULT_LIMIT = 20;

/**
 * Create a new TeamMaster entry
 */
const createNewTeamMasterEntry = async (data) => {
  try {
    const {
      team_name,
      team_code,
      description,
      parent_team_id,
      email,
      department,
      location,
      max_capacity,
      meta_data,
    } = data;

    if (!team_name) throw new Error("team_name is required");

    // Check for unique team_code if provided
    if (team_code) {
      const existingTeam = await TeamMaster.findOne({ where: { team_code } });
      if (existingTeam) throw new Error("team_code already exists");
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
 * Accepts filters: q, department, is_active, sort_by, sort_order, limit, offset, page
 * Returns: { rows: [...], meta: {...} }
 */
const getAllTeamMaster = async (opts = {}) => {
  try {
    const {
      q,
      department,
      is_active = true,
      sort_by = "team_name",
      sort_order = "asc",
      limit = DEFAULT_LIMIT,
      offset = 0,
      page = 1,
    } = opts;

    const where = {};
    if (typeof is_active !== "undefined") where.is_active = is_active;
    if (department) where.department = department;
    if (q) {
      where[Op.or] = [
        { team_name: { [Op.iLike]: `%${q}%` } },
        { team_code: { [Op.iLike]: `%${q}%` } },
        { department: { [Op.iLike]: `%${q}%` } },
      ];
    }

    const order = [[sort_by, sort_order.toUpperCase()]];

    const { rows, count } = await TeamMaster.findAndCountAll({
      where,
      order,
      limit,
      offset,
    });

    const meta = {
      total_items: count,
      total_pages: Math.max(1, Math.ceil(count / limit)),
      current_page: page,
      per_page: limit,
    };

    return { rows, meta };
  } catch (error) {
    throw error;
  }
};

/**
 * Create a new TeamUser
 */
const createTeamUser = async (data) => {
  try {
    const {
      team_id,
      role,
      can_assign_tasks,
      can_approve_tasks,
      max_task_capacity,
      added_by,
      meta_data,
      team_user_id,
      joined_at,
    } = data;

    if (!team_id) throw new Error("team_id is required");
    if (!role) throw new Error("role is required");

    // Validate role enum
    const allowedRoles = ["LEAD", "CO_LEAD", "MEMBER", "OBSERVER", "ADMIN"];
    if (!allowedRoles.includes(role)) throw new Error(`role must be one of [${allowedRoles.join(", ")}]`);

    // Validate team exists
    const team = await TeamMaster.findOne({ where: { team_id, is_active: true } });
    if (!team) throw new Error("Team not found or inactive");

    // Optionally: ensure team capacity not exceeded if max_capacity set on TeamMaster
    if (team.max_capacity && team.current_workload >= team.max_capacity) {
      throw new Error("Team has reached its max capacity");
    }

    const payload = {
      team_id,
      role,
      can_assign_tasks: !!can_assign_tasks,
      can_approve_tasks: !!can_approve_tasks,
      max_task_capacity,
      added_by,
      meta_data,
    };

    if (team_user_id) payload.team_user_id = team_user_id;
    if (joined_at) payload.joined_at = joined_at;

    const teamUser = await TeamUser.create(payload);

    // update team current_workload if needed
    if (typeof team.current_workload === "number") {
      team.current_workload = (team.current_workload || 0) + 1;
      await team.save();
    }

    return teamUser;
  } catch (error) {
    throw error;
  }
};

/**
 * Get all TeamUsers (optionally filter by team_id)
 * Returns { rows, meta }
 */
const getAllTeamUser = async (opts = {}) => {
  try {
    const {
      team_id,
      role,
      q,
      limit = DEFAULT_LIMIT,
      offset = 0,
      page = 1,
      sort_by = "joined_at",
      sort_order = "desc",
    } = opts;

    const where = {};
    if (typeof team_id !== "undefined" && team_id !== null) where.team_id = team_id;
    if (role) where.role = role;

    if (q) {
      where[Op.or] = [
        { "$team.team_name$": { [Op.iLike]: `%${q}%` } },
        // If meta_data has searchable text, use raw query or JSON search depending on DB
      ];
    }

    const { rows, count } = await TeamUser.findAndCountAll({
      where,
      include: [{ model: TeamMaster, as: "team" }],
      order: [[sort_by, sort_order.toUpperCase()]],
      limit,
      offset,
    });

    const meta = {
      total_items: count,
      total_pages: Math.max(1, Math.ceil(count / limit)),
      current_page: page,
      per_page: limit,
    };

    return { rows, meta };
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
      "current_task_count",
      "joined_at",
      "added_by",
    ];

    allowedFields.forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(data, field)) {
        user[field] = data[field];
      }
    });

    // Validate role if provided
    if (data.role) {
      const allowedRoles = ["LEAD", "CO_LEAD", "MEMBER", "OBSERVER", "ADMIN"];
      if (!allowedRoles.includes(data.role)) throw new Error(`role must be one of [${allowedRoles.join(", ")}]`);
    }

    await user.save();

    // If is_active changed to false, decrement team current_workload
    if (typeof data.is_active !== "undefined" && data.is_active === false) {
      const team = await TeamMaster.findOne({ where: { team_id: user.team_id } });
      if (team && typeof team.current_workload === "number" && team.current_workload > 0) {
        team.current_workload -= 1;
        await team.save();
      }
    }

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
