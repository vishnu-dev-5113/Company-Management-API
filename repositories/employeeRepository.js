const pool = require("../database");

class EmployeeRepository {
  findAllEmployees = async () => {
    const employees = await pool.query(
      "SELECT e.emp_uid, e.first_name, e.last_name, e.age, e.gender, d.dept_uid, d.department_name FROM employee e LEFT JOIN department d ON e.dept_uid = d.dept_uid",
    );
    return employees.rows;
  };

  findEmployeeById = async (id) => {
    const query = `SELECT * FROM employee WHERE emp_uid = $1`;
    const employee = await pool.query(query, [id]);
    return employee.rows[0];
  };

  findEmployeeByName = async (firstName, lastName) => {
    const query = `SELECT * FROM employee WHERE LOWER(first_name) = LOWER($1) AND LOWER(last_name) = LOWER($2);`;
    const employee = await pool.query(query, [firstName, lastName]);
    return employee.rows[0];
  };

  findAllEmployeesByDepartment = async (departmentId) => {
    const query = `SELECT * FROM employee WHERE dept_uid = $1`;
    const employee = await pool.query(query, [departmentId]);
    return employee.rows;
  };

  createEmployee = async (body) => {
    const { firstName, lastName, age, gender, departmentId } = body;
    const query =
      "INSERT INTO employee ( first_name, last_name, gender, age, dept_uid) VALUES ( $1, $2, $3, $4, $5) RETURNING *";
    const result = await pool.query(query, [
      firstName,
      lastName,
      gender,
      age,
      departmentId,
    ]);
    return result.rows[0];
  };

  updateEmployee = async (body) => {
    const { firstName, lastName, age, gender, departmentId, employeeId } = body;
    const query =
      "UPDATE employee SET first_name = $1, last_name = $2, gender = $3, age = $4, dept_uid = $5 WHERE emp_uid = $6 RETURNING *";
    const result = await pool.query(query, [
      firstName,
      lastName,
      gender,
      age,
      departmentId,
      employeeId,
    ]);
    return result.rows[0];
  };

  deleteEmployee = async (id) => {
    const query = "DELETE FROM employee WHERE emp_uid = $1 RETURNING emp_uid";
    const result = await pool.query(query, [id]);
    return result.rows[0].emp_uid;
  };
}

module.exports = new EmployeeRepository();
