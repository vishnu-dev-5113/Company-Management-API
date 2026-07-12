const express = require("express");
const employeeController = require("../../controllers/employeeController");

const router = express.Router();

router.route("/getAllEmployees").get(employeeController.getAllEmployees);
router.route("/getById/:id").get(employeeController.getEmployeeById);
router.route("/createEmployee").post(employeeController.createEmployee);
router.route("/updateEmployee").put(employeeController.updateEmployee);
router.route("/deleteById/:id").delete(employeeController.deleteEmployeeById);

module.exports = router;
