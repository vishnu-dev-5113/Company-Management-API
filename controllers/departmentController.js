const pool = require("../database");
const departmentRepository = require("../repositories/departmentRepository");
const departmentService = require("../services/departmentService");
const AppError = require("../utils/AppError");

const getAllDepartment = async (req, res, next) => {
  try {
    const result = await departmentRepository.findAllDepartment();
    res.status(200).json({
      data: result,
      message: result.length > 0 ? "Records Found" : "No Data Available",
    });
  } catch (error) {
    next(error);
  }
};

const getDepartmentById = async (req, res, next) => {
  const id = req.params.id;
  if (id !== null) {
    try {
      const result = await departmentRepository.findDepartmentById(id);
      if (result) {
        res.json({
          data: result,
          message: "department data found",
        });
      } else {
        throw new AppError(404, "department data not found");
      }
    } catch (error) {
      next(error);
    }
  } else {
    throw new AppError(400, "department id not found");
  }
};

const createDepartment = async (req, res, next) => {
  const { departmentName } = req.body;
  if (!departmentName) {
    throw new Error(400, "employee details not found");
  } else {
    try {
      const result = await departmentService.create(req.body);
      res.json({
        data: result,
        message: "department created successfully",
      });
    } catch (error) {
      next(error);
    }
  }
};

const updateDepartment = async (req, res, next) => {
  const updateData = req.body;
  if (updateData.departmentId) {
    try {
      const result = await departmentService.update(updateData);
      res.json({
        data: result,
        message: "department updated successfully",
      });
    } catch (error) {
      next(error);
    }
  } else {
    throw new AppError(400, "department id not found");
  }
};

const deleteDepartmentById = async (req, res, next) => {
  const id = req.params.id;
  if (id) {
    try {
      const result = await departmentService.delete(id);
      res.json({
        id: result,
        message: "department deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  } else {
    throw new AppError(400, "department id not found");
  }
};

module.exports = {
  getAllDepartment,
  getDepartmentById,
  createDepartment,
  updateDepartment,
  deleteDepartmentById,
};
