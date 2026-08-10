const pool = require("../database");

class DepartmentRepository {
  findAllDepartment = async () => {
    const department = await pool.query("SELECT * FROM department");
    return department.rows;
  };

  findDepartmentById = async (id) => {
    const query = `SELECT * FROM department WHERE dept_uid = $1`;
    const department = await pool.query(query, [id]);
    return department.rows[0];
  };

  findDepartmentByName = async (departmentName, departmentId) => {
    const query = `SELECT * FROM department WHERE LOWER(department_name) = LOWER($1) AND dept_uid <> $2`;
    const department = await pool.query(query, [departmentName, departmentId]);
    return department.rows[0];
  };

  createDepartment = async (body) => {
    const { departmentName } = body;
    const query =
      "INSERT INTO department (department_name) VALUES ($1) RETURNING *";
    const result = await pool.query(query, [departmentName]);
    return result.rows[0];
  };

  updateDepartment = async (body) => {
    const { departmentName, departmentId } = body;
    const query =
      "UPDATE department SET department_name = $1 WHERE dept_uid = $2 RETURNING *";
    const result = await pool.query(query, [departmentName, departmentId]);
    return result.rows[0];
  };

  deleteDepartmentById = async (id) => {
    const query =
      "DELETE FROM department WHERE dept_uid = $1 RETURNING dept_uid";
    const result = await pool.query(query, [id]);
    return result.rows[0].dept_uid;
  };
}

module.exports = new DepartmentRepository();
