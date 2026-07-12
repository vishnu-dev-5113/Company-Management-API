const pool = require("../database");

const getAllDepartment = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM department");
    res.status(200).json({
      data: result.rows,
      message: result.rows.length > 0 ? "Records Found" : "No Data Available",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getDepartmentById = async (req, res) => {
  if (req.params.id !== null) {
    try {
      const result = await pool.query(
        `SELECT * FROM department WHERE dept_uid = $1`,
        [req.params.id],
      );
      if (result.rows[0]) {
        res.json({
          data: result.rows[0],
          message: "department data found",
        });
      } else {
        res
          .status(404)
          .json({ data: null, message: "department data not found" });
      }
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  } else {
    res.status(400).json({ message: "department id not found" });
  }
};

const createDepartment = async (req, res) => {
  const body = req.body;
  if (!body.departmentName) {
    res.status(400).json({ message: "employee details not found" });
  } else {
    try {
      const result = await pool.query(
        "INSERT INTO department ( dept_name, description) VALUES ( $1, $2) RETURNING *",
        [body.departmentName, body.description],
      );

      res.json({
        data: result.rows[0],
        message: "department created successfully",
      });
    } catch (error) {
      res.status(500).json({ data: null, message: error.message });
    }
  }
};

const updateDepartment = async (req, res) => {
  const updateData = req.body;
  if (updateData.dept_uid) {
    try {
      const result = await pool.query(
        "UPDATE department SET dept_name = $1, description = $2, dept_uid = $3 WHERE dept_uid = $3 RETURNING *",
        [
          updateData.departmentName,
          updateData.description,
          updateData.dept_uid,
        ],
      );
      res.json({
        data: result.rows[0],
        message: "department updated successfully",
      });
    } catch (error) {
      res.status(500).json({
        data: null,
        message: error.message,
      });
    }
  } else {
    res.status(400).json({ message: "department id not found" });
  }
};

const deleteDepartmentById = async (req, res) => {
  const id = req.params.id;
  if (id) {
    try {
      const result = await pool.query(
        "DELETE FROM department WHERE dept_uid = $1 RETURNING emp_uid",
        [id],
      );
      res.json({
        emp_uid: result.rows[0].emp_uid,
        message: "department deleted successfully",
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  } else {
    res.status(400).json({ message: "department id not found" });
  }
};

module.exports = {
  getAllDepartment,
  getDepartmentById,
  createDepartment,
  updateDepartment,
  deleteDepartmentById,
};
