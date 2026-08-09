const departmentRepository = require("../repositories/departmentRepository");
const employeeRepository = require("../repositories/employeeRepository");
const AppError = require("../utils/AppError");

class EmployeeService {
  create = async (body) => {
    // prevent from adding duplicate employee
    const { firstName, lastName, departmentId } = body;
    const employee = await employeeRepository.findEmployeeByName(
      firstName,
      lastName,
    );
    if (!employee) {
      if (departmentId) {
        // Ensure department exist if department id provided
        const department =
          await departmentRepository.findDepartmentById(departmentId);
        if (department) {
          return await employeeRepository.createEmployee(body);
        } else {
          throw new AppError(400, "department not exists");
        }
      }
      return await employeeRepository.createEmployee(body);
    } else {
      throw new AppError(400, "employee already exists");
    }
  };

  update = async (body) => {
    const { employeeId, departmentId } = body;
    // check employee exist or not
    const employee = await employeeRepository.findEmployeeById(employeeId);
    if (employee) {
      if (departmentId) {
        // Ensure department exist if department id provided
        const department =
          await departmentRepository.findDepartmentById(departmentId);
        if (department) {
          return await employeeRepository.updateEmployee(body);
        } else {
          throw new AppError(400, "department not exists");
        }
      }
      return await employeeRepository.updateEmployee(body);
    } else {
      throw new AppError(400, "employee not exists");
    }
  };

  delete = async (id) => {
    // check employee exist or not
    const employee = await employeeRepository.findEmployeeById(id);
    if (employee) {
      return await employeeRepository.deleteEmployee(id);
    } else {
      throw new AppError(400, "employee not exists");
    }
  };
}

module.exports = new EmployeeService();
