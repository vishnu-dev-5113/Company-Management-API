const express = require("express");
const departmentController = require("../../controllers/departmentController");
const router = express.Router();

router.route("/getAllDepartments").get(departmentController.getAllDepartment);
router
  .route("/getDepartmentById/:id")
  .get(departmentController.getDepartmentById);
router.route("/createDepartment").post(departmentController.createDepartment);
router.route("/updateDepartment").put(departmentController.updateDepartment);
router
  .route("/deleteDepartmentById/:id")
  .delete(departmentController.deleteDepartmentById);

module.exports = router;
