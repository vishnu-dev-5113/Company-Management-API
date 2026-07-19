const pool = require('../database')

const getAllEmployeesRepo = async () => {
    const employees = await pool.query("SELECT * FROM employees");
    return employees.rows
}

const getEmployeeByIdRepo = async (id) => {
    const employee = await pool.query(
        `SELECT * FROM employees WHERE emp_uid = $1`,
        [id],
    );
    return employee.rows[0]
}

module.exports = { getAllEmployeesRepo, getEmployeeByIdRepo }