// validation/teamSchemas.js
const Joi = require("joi");

const uuid = Joi.string().guid({ version: ["uuidv4", "uuidv1"] });

const TeamMasterCreateSchema = Joi.object({
  team_name: Joi.string().max(200).required(),
  team_code: Joi.string().max(50).optional(),
  description: Joi.string().allow(null, "").optional(),
  parent_team_id: uuid.allow(null).optional(),
  email: Joi.string().email().allow(null, "").optional(),
  department: Joi.string().max(100).allow(null, "").optional(),
  location: Joi.string().max(200).allow(null, "").optional(),
  max_capacity: Joi.number().integer().min(1).optional(),
  meta_data: Joi.object().optional(),
});

const TeamUserCreateSchema = Joi.object({
  team_id: uuid.required(),
  role: Joi.string().valid("LEAD", "CO_LEAD", "MEMBER", "OBSERVER", "ADMIN").required(),
  can_assign_tasks: Joi.boolean().optional(),
  can_approve_tasks: Joi.boolean().optional(),
  max_task_capacity: Joi.number().integer().min(0).optional(),
  added_by: uuid.allow(null).optional(),
  meta_data: Joi.object().optional(),
});

const TeamUserUpdateSchema = Joi.object({
  role: Joi.string().valid("LEAD", "CO_LEAD", "MEMBER", "OBSERVER", "ADMIN").optional(),
  is_active: Joi.boolean().optional(),
  can_assign_tasks: Joi.boolean().optional(),
  can_approve_tasks: Joi.boolean().optional(),
  max_task_capacity: Joi.number().integer().min(0).optional(),
  left_at: Joi.date().iso().allow(null).optional(),
  meta_data: Joi.object().optional(),
});

const TeamMasterListQuerySchema = Joi.object({
  q: Joi.string().allow("", null).optional(),
  department: Joi.string().optional(),
  is_active: Joi.boolean().optional(),
  sort_by: Joi.string().valid("team_name", "created_at", "current_workload").optional(),
  sort_order: Joi.string().valid("asc", "desc").optional(),
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(200).default(20),
});

const TeamUserListQuerySchema = Joi.object({
  team_id: uuid.allow(null).optional(),
  role: Joi.string().valid("LEAD", "CO_LEAD", "MEMBER", "OBSERVER", "ADMIN").optional(),
  q: Joi.string().allow("", null).optional(),
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(200).default(20),
});

module.exports = {
  TeamMasterCreateSchema,
  TeamUserCreateSchema,
  TeamUserUpdateSchema,
  TeamMasterListQuerySchema,
  TeamUserListQuerySchema,
};
