const pool = require("../database");
const employeeRepository = require("../repositories/employeeRepository");
const employeeService = require("../services/employeeService");
const AppError = require("../utils/AppError");

const getAllEmployees = async (req, res, next) => {
  try {
    const result = await employeeRepository.findAllEmployees();
    res.status(200).json({
      data: result,
      message: result.length > 0 ? "Records Found" : "No Data Available",
    });
  } catch (error) {
    next(error);
  }
};

const getEmployeeById = async (req, res, next) => {
  const id = req.params.id;
  console.log(!id, "emp-id");
  if (id) {
    try {
      const result = await employeeRepository.findEmployeeById(id);
      if (result) {
        res.json({
          data: result,
          message: "employee data found",
        });
      } else {
        throw new AppError(404, "employee data not found");
      }
    } catch (error) {
      next(error);
    }
  } else {
    throw new AppError(400, "employee id not found");
  }
};

const createEmployee = async (req, res, next) => {
  const { firstName, lastName, age, gender } = req.body;
  if (!firstName || !lastName || !age || !gender) {
    throw new AppError(400, "employee details not found");
  } else {
    try {
      const result = await employeeService.create(req.body);
      res.json({
        data: result,
        message: "employee created successfully",
      });
    } catch (error) {
      next(error);
    }
  }
};

const updateEmployee = async (req, res, next) => {
  const updateData = req.body;
  if (updateData.employeeId) {
    try {
      const result = await employeeService.update(updateData);
      res.json({
        data: result,
        message: "employee updated successfully",
      });
    } catch (error) {
      next(error);
    }
  } else {
    throw new AppError(400, "employee id not found");
  }
};

const deleteEmployeeById = async (req, res, next) => {
  const id = req.params.id;
  if (id) {
    try {
      const result = await employeeService.delete(id);
      res.json({
        id: result,
        message: "employee deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  } else {
    throw new AppError(400, "employee id not found");
  }
};

module.exports = {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployeeById,
};
