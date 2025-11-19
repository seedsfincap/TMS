let express = require("express");

const {  
  addTaskStatusMasterHandler, 
  getAllStatusMasterHandler 
} = require("../../controller/Task/TaskMasterController");

const { 
  createNewTaskWithValidationHandler,
  assignTaskHandler,
  changeTaskStatusHandler,
  changePriorityHandler,
  updateTaskTitleAndDescriptionHandler,
  getTaskHandler
} = require("../../controller/Task/TaskController");

let router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Task Status
 *   description: Task Status Management APIs
 */

/**
 * @swagger
 * tags:
 *   name: Task
 *   description: Task Operations APIs
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     TaskStatus:
 *       type: object
 *       required:
 *         - status_name
 *         - status_code
 *         - order_no
 *       properties:
 *         status_name:
 *           type: string
 *         status_code:
 *           type: string
 *         description:
 *           type: string
 *         order_no:
 *           type: number
 *         is_initial:
 *           type: boolean
 *         is_final:
 *           type: boolean
 *         allowed_transitions:
 *           type: array
 *           items:
 *             type: string
 *         color_code:
 *           type: string
 *         icon:
 *           type: string
 */

/**
 * @swagger
 * /task/add-task-status:
 *   post:
 *     summary: Create a new task status
 *     tags: [Task Status]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TaskStatus'
 *     responses:
 *       201:
 *         description: Task status created successfully
 */
router.post("/add-task-status", addTaskStatusMasterHandler);

/**
 * @swagger
 * /task/get-all-status:
 *   get:
 *     summary: Get all task statuses
 *     tags: [Task Status]
 *     responses:
 *       200:
 *         description: List of all task statuses
 */
router.get("/get-all-status", getAllStatusMasterHandler);





/**
 * @swagger
 * components:
 *   schemas:
 *     TaskCreate:
 *       type: object
 *       required:
 *         - title
 *         - description
 *         - requirement
 *         - current_status_id
 *         - priority
 *         - task_type
 *         - created_by
 *       properties:
 *         parent_task_id:
 *           type: string
 *           format: uuid
 *         title:
 *           type: string
 *           example: "Implement login API"
 *         description:
 *           type: string
 *           example: "Create login API using JWT auth"
 *         requirement:
 *           type: string
 *           example: "JWT auth + validation"
 *         current_status_id:
 *           type: string
 *           format: uuid
 *           example: "bc3afe89-1cdc-44e0-a83c-aea828"
 *         priority:
 *           type: string
 *           enum: ["LOW","MEDIUM","HIGH","CRITICAL"]
 *           example: "HIGH"
 *         task_type:
 *           type: string
 *           example: "FEATURE"
 *         due_date:
 *           type: string
 *           format: date
 *           example: "2025-01-31"
 *         start_date:
 *           type: string
 *           format: date
 *           example: "2025-01-20"
 *         estimated_hours:
 *           type: number
 *           example: 10
 *         actual_hours:
 *           type: number
 *           example: 0
 *         completion_percentage:
 *           type: number
 *           example: 0
 *         tags:
 *           type: array
 *           items:
 *             type: string
 *           example: ["backend", "urgent"]
 *         is_recurring:
 *           type: boolean
 *           example: false
 *         recurrence_pattern:
 *           type: string
 *           example: null
 *         external_reference_id:
 *           type: string
 *           example: "CRM-45633"
 *         external_system:
 *           type: string
 *           example: "ZOHO"
 *         created_by:
 *           type: string
 *           format: uuid
 *           example: "bc3afe89-1cdc-44e0-a83c-aea828"
 *         meta_data:
 *           type: object
 *           example: { "browser": "Chrome", "device": "Windows" }
 *
 *     TaskAssign:
 *       type: object
 *       required:
 *         - task_id
 *         - assigned_to
 *         - updated_by
 *       properties:
 *         task_id:
 *           type: string
 *           format: uuid
 *         assigned_to:
 *           type: string
 *           format: uuid
 *         updated_by:
 *           type: string
 *           format: uuid
 *
 *     TaskStatusUpdate:
 *       type: object
 *       required:
 *         - task_id
 *         - new_status_id
 *         - updated_by
 *       properties:
 *         task_id:
 *           type: string
 *           format: uuid
 *         new_status_id:
 *           type: string
 *           format: uuid
 *           example: "bc3afe89-1cdc-44e0-a83c-aea828"
 *         updated_by:
 *           type: string
 *           format: uuid
 *
 *     TaskPriorityUpdate:
 *       type: object
 *       required:
 *         - task_id
 *         - priority
 *         - updated_by
 *       properties:
 *         task_id:
 *           type: string
 *           format: uuid
 *         priority:
 *           type: string
 *           enum: ["LOW","MEDIUM","HIGH","CRITICAL"]
 *         updated_by:
 *           type: string
 *           format: uuid
 *
 *     TaskUpdateDetails:
 *       type: object
 *       required:
 *         - task_id
 *         - title
 *         - description
 *         - updated_by
 *       properties:
 *         task_id:
 *           type: string
 *           format: uuid
 *         title:
 *           type: string
 *         description:
 *           type: string
 *         updated_by:
 *           type: string
 *           format: uuid
 */

/**
 * @swagger
 * /task/create:
 *   post:
 *     summary: Create a new task
 *     tags: [Task]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TaskCreate'
 *     responses:
 *       201:
 *         description: Task created successfully
 *       400:
 *         description: Validation error
 */
router.post("/create", createNewTaskWithValidationHandler);



/**
 * @swagger
 * /task/assign:
 *   post:
 *     summary: Assign a task to a user
 *     tags: [Task]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TaskAssign'
 *     responses:
 *       200:
 *         description: Task assigned successfully
 */
router.post("/assign", assignTaskHandler);



/**
 * @swagger
 * /task/change-status:
 *   put:
 *     summary: Change task status
 *     tags: [Task]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TaskStatusUpdate'
 *     responses:
 *       200:
 *         description: Status updated successfully
 */
router.put("/change-status", changeTaskStatusHandler);




/**
 * @swagger
 * /task/change-priority:
 *   put:
 *     summary: Change a task priority
 *     tags: [Task]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TaskPriorityUpdate'
 *     responses:
 *       200:
 *         description: Priority updated successfully
 */
router.put("/change-priority", changePriorityHandler);



/**
 * @swagger
 * /task/update:
 *   put:
 *     summary: Update task title & description
 *     tags: [Task]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TaskUpdateDetails'
 *     responses:
 *       200:
 *         description: Task updated successfully
 */
router.put("/update", updateTaskTitleAndDescriptionHandler);



/**
 * @swagger
 * /task/get/{task_id}:
 *   get:
 *     summary: Get a task with its relations
 *     tags: [Task]
 *     parameters:
 *       - in: path
 *         name: task_id
 *         required: true
 *         schema:
 *           type: string
 *         example: "a1c4d2e2-12ab-45fa-a123-55ade"
 *     responses:
 *       200:
 *         description: Task details
 *       404:
 *         description: Task not found
 */
router.get("/get/:task_id", getTaskHandler);



module.exports = router;
