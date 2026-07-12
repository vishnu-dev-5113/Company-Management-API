const pool = require("../database");

const getAllEmployees = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM employees");
    res.status(200).json({
      data: result.rows,
      message: result.rows.length > 0 ? "Records Found" : "No Data Available",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getEmployeeById = async (req, res) => {
  if (req.params.id !== null) {
    try {
      const result = await pool.query(
        `SELECT * FROM employees WHERE emp_uid = $1`,
        [req.params.id],
      );
      if (result.rows[0]) {
        res.json({
          data: result.rows[0],
          message: "employee data found",
        });
      } else {
        res
          .status(404)
          .json({ data: null, message: "employee data not found" });
      }
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  } else {
    res.status(400).json({ message: "employee id not found" });
  }
};

const createEmployee = async (req, res) => {
  const body = req.body;
  if (!body.firstname || !body.lastname || !body.gender) {
    res.status(400).json({ message: "employee details not found" });
  } else {
    try {
      const result = await pool.query(
        "INSERT INTO employees ( first_name, last_name, gender, age, dept_id) VALUES ( $1, $2, $3, $4, $5) RETURNING *",
        [
          body.firstname,
          body.lastname,
          body.gender,
          body.age,
          body.departmentId,
        ],
      );

      res.json({
        data: result.rows[0],
        message: "employee created successfully",
      });
    } catch (error) {
      res.status(500).json({ data: null, message: error.message });
    }
  }
};

const updateEmployee = async (req, res) => {
  const updateData = req.body;
  console.log(updateData.departmentId, "dept-id");
  if (updateData.employeeId) {
    try {
      const result = await pool.query(
        "UPDATE employees SET first_name = $1, last_name = $2, gender = $3, age = $4, emp_uid = $5, dept_id = $6 WHERE emp_uid = $5 RETURNING *",
        [
          updateData.firstname,
          updateData.lastname,
          updateData.gender,
          updateData.age,
          updateData.employeeId,
          updateData.departmentId,
        ],
      );
      res.json({
        data: result.rows[0],
        message: "employee updated successfully",
      });
    } catch (error) {
      res.status(500).json({
        data: null,
        message: error.message,
      });
    }
  } else {
    res.status(400).json({ message: "employee id not found" });
  }
};

const deleteEmployeeById = async (req, res) => {
  const id = req.params.id;
  if (id) {
    try {
      const result = await pool.query(
        "DELETE FROM employees WHERE emp_uid = $1 RETURNING emp_uid",
        [id],
      );
      res.json({
        emp_uid: result.rows[0].emp_uid,
        message: "employee deleted successfully",
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  } else {
    res.status(400).json({ message: "employee id not found" });
  }
};

module.exports = {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployeeById,
};
