const departmentRepository = require("../repositories/departmentRepository");
const employeeRepository = require("../repositories/employeeRepository");
const AppError = require("../utils/AppError");

class DepartmentService {
  create = async (body) => {
    return await departmentRepository.createDepartment(body);
  };
  update = async (body) => {
    // prevent update department if already exist
    const department = await departmentRepository.findDepartmentByName(
      body.departmentName,
      body.departmentId,
    );
    if (department) {
      throw new AppError(409, "department name already exists");
    } else {
      return await departmentRepository.updateDepartment(body);
    }
  };
  delete = async (id) => {
    // Prevent deleting if employee exists
    const employee = await employeeRepository.findAllEmployeesByDepartment(id);
    if (employee && employee.length > 0) {
      throw new AppError(400, "employees exist in requested department");
    } else {
      return await departmentRepository.deleteDepartmentById(id);
    }
  };
}

module.exports = new DepartmentService();
