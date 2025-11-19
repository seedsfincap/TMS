// routes/user/teamRoutes.js
/**
 * Team routes + Swagger JSDoc tags
 *
 * Note: this file expects that you mount router under /team in your main express app:
 *   app.use('/team', require('./routes/user/teamRoutes'));
 */

const express = require("express");
const router = express.Router();

const {
  createNewTeamMasterEntryHandler,
  createTeamUserHandler,
  getAllTeamMasterHandler,
  getAllTeamUserHandler,
  getUserProfileHandler,
  updateUserHandler,
} = require("../../controller/User/UserController");

const { validateRequest } = require("../../middleware/validateRequest");
const { TeamMasterCreateSchema, TeamUserCreateSchema, TeamUserUpdateSchema, TeamMasterListQuerySchema, TeamUserListQuerySchema  } = require("../../validation/teamSchemas");


/**
 * @swagger
 * components:
 *   schemas:
 *     
 *     TeamMasterCreate:
 *       type: object
 *       required:
 *         - team_name
 *       properties:
 *         team_name:
 *           type: string
 *           example: "Backend Team"
 *         team_code:
 *           type: string
 *           example: "ENG-BE"
 *         description:
 *           type: string
 *           example: "Handles all backend services"
 *         parent_team_id:
 *           type: string
 *           format: uuid
 *         email:
 *           type: string
 *           example: "backend@company.com"
 *         department:
 *           type: string
 *           example: "Engineering"
 *         location:
 *           type: string
 *           example: "Bangalore"
 *         max_capacity:
 *           type: number
 *           example: 20
 *         meta_data:
 *           type: object
 *           example:
 *             notes: "Team created for core projects"
 *
 *
 *     TeamMasterResponse:
 *       type: object
 *       properties:
 *         team_id:
 *           type: string
 *           format: uuid
 *         team_name:
 *           type: string
 *         team_code:
 *           type: string
 *         description:
 *           type: string
 *         parent_team_id:
 *           type: string
 *         email:
 *           type: string
 *         department:
 *           type: string
 *         location:
 *           type: string
 *         is_active:
 *           type: boolean
 *         max_capacity:
 *           type: number
 *         current_workload:
 *           type: number
 *         meta_data:
 *           type: object
 *         created_at:
 *           type: string
 *         updated_at:
 *           type: string
 *
 *
 *     TeamUserCreate:
 *       type: object
 *       required:
 *         - team_id
 *         - role
 *       properties:
 *         team_id:
 *           type: string
 *           format: uuid
 *         role:
 *           type: string
 *           enum: [LEAD, CO_LEAD, MEMBER, OBSERVER, ADMIN]
 *         can_assign_tasks:
 *           type: boolean
 *         can_approve_tasks:
 *           type: boolean
 *         max_task_capacity:
 *           type: number
 *           example: 10
 *         added_by:
 *           type: string
 *           format: uuid
 *         meta_data:
 *           type: object
 *           example:
 *             notes: "Senior Member"
 *
 *
 *     TeamUserResponse:
 *       type: object
 *       properties:
 *         team_user_id:
 *           type: string
 *         team_id:
 *           type: string
 *         role:
 *           type: string
 *         is_active:
 *           type: boolean
 *         can_assign_tasks:
 *           type: boolean
 *         can_approve_tasks:
 *           type: boolean
 *         max_task_capacity:
 *           type: number
 *         current_task_count:
 *           type: number
 *         joined_at:
 *           type: string
 *         left_at:
 *           type: string
 *         added_by:
 *           type: string
 *         meta_data:
 *           type: object
 *
 *
 *     TeamUserUpdate:
 *       type: object
 *       properties:
 *         role:
 *           type: string
 *           enum: [LEAD, CO_LEAD, MEMBER, OBSERVER, ADMIN]
 *         is_active:
 *           type: boolean
 *         can_assign_tasks:
 *           type: boolean
 *         can_approve_tasks:
 *           type: boolean
 *         max_task_capacity:
 *           type: number
 *         left_at:
 *           type: string
 *           format: date-time
 *         meta_data:
 *           type: object
 *
 *
 *     PaginationQuery:
 *       type: object
 *       properties:
 *         page:
 *           type: number
 *           example: 1
 *         limit:
 *           type: number
 *           example: 10
 *         search:
 *           type: string
 *           example: "backend"
 *
 *
 *     PaginatedTeamMasterResponse:
 *       type: object
 *       properties:
 *         total:
 *           type: number
 *         page:
 *           type: number
 *         limit:
 *           type: number
 *         totalPages:
 *           type: number
 *         data:
 *           type: array
 *           items:
 *             $ref: "#/components/schemas/TeamMasterResponse"
 *
 *
 *     PaginatedTeamUserResponse:
 *       type: object
 *       properties:
 *         total:
 *           type: number
 *         page:
 *           type: number
 *         limit:
 *           type: number
 *         totalPages:
 *           type: number
 *         data:
 *           type: array
 *           items:
 *             $ref: "#/components/schemas/TeamUserResponse"
 */




/**
 * @swagger
 * tags:
 *   - name: Team
 *     description: Team master and team user management
 */

/**
 * @swagger
 * /team/create:
 *   post:
 *     summary: Create a new team (TeamMaster)
 *     tags: [Team]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TeamMasterCreate'
 *     responses:
 *       201:
 *         description: Team created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TeamMasterResponse'
 */
router.post("/create", validateRequest(TeamMasterCreateSchema), createNewTeamMasterEntryHandler);

/**
 * @swagger
 * /team/create-user:
 *   post:
 *     summary: Add a user to a team (TeamUser)
 *     tags: [Team]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TeamUserCreate'
 *     responses:
 *       201:
 *         description: Team user created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TeamUserResponse'
 */
router.post(
    "/create-user",
     validateRequest(TeamUserCreateSchema), 
     createTeamUserHandler
    );

/**
 * @swagger
 * /team/get-all-teams:
 *   get:
 *     summary: Get all active teams (supports filter, search, sort, pagination)
 *     tags: [Team]
 *     parameters:
 *       - in: query
 *         name: q
 *         schema:
 *           type: string
 *         description: Full-text search on team_name, team_code or department
 *       - in: query
 *         name: department
 *         schema:
 *           type: string
 *       - in: query
 *         name: is_active
 *         schema:
 *           type: boolean
 *       - in: query
 *         name: sort_by
 *         schema:
 *           type: string
 *           enum: [team_name, created_at, current_workload]
 *       - in: query
 *         name: sort_order
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *     responses:
 *       200:
 *         description: Teams fetched successfully with pagination metadata
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/PaginatedTeamMasterResponse'
 */
router.get("/get-all-teams", validateRequest(TeamMasterListQuerySchema, "query"), getAllTeamMasterHandler);

/**
 * @swagger
 * /team/get-all-users:
 *   get:
 *     summary: Get all team users (supports filter, search, sort, pagination)
 *     tags: [Team]
 *     parameters:
 *       - in: query
 *         name: team_id
 *         schema:
 *           type: string
 *           format: uuid
 *       - in: query
 *         name: role
 *         schema:
 *           type: string
 *           enum: [LEAD,CO_LEAD,MEMBER,OBSERVER,ADMIN]
 *       - in: query
 *         name: q
 *         schema:
 *           type: string
 *         description: Search in meta_data or other text fields
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *     responses:
 *       200:
 *         description: Team users fetched successfully with pagination metadata
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/PaginatedTeamUserResponse'
 */
router.get("/get-all-users", validateRequest(TeamUserListQuerySchema, "query"), getAllTeamUserHandler);

/**
 * @swagger
 * /team/get-user-profile/{team_user_id}:
 *   get:
 *     summary: Get a team user profile by id
 *     tags: [Team]
 *     parameters:
 *       - in: path
 *         name: team_user_id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: UUID of the team user
 *     responses:
 *       200:
 *         description: User profile fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TeamUserResponse'
 *       404:
 *         description: User not found
 */
router.get("/get-user-profile/:team_user_id", getUserProfileHandler);

/**
 * @swagger
 * /team/update-user/{team_user_id}:
 *   put:
 *     summary: Update a team user
 *     tags: [Team]
 *     parameters:
 *       - in: path
 *         name: team_user_id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: UUID of the team user to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TeamUserUpdate'
 *     responses:
 *       200:
 *         description: User updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TeamUserResponse'
 *       400:
 *         description: Validation error
 */
router.put("/update-user/:team_user_id", validateRequest(TeamUserUpdateSchema), updateUserHandler);

module.exports = router;
