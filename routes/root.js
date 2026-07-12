const path = require("node:path");
const express = require("express");

const router = express.Router();

router.get(["/", "/index", "/index.html"], (req, res) => {
  res.sendFile(path.join(__dirname, "..", "view", "index.html"));
});
router.get(["/old-page", "/old-page.html"], (req, res) => {
  res.redirect(301, "new-page.html");
});
router.get(["/new-page", "/new-page.html"], (req, res) => {
  res.sendFile(path.join(__dirname, "..", "view", "new-page.html"));
});

// Route handlers
// Method - 1
router.get(
  "/file-check",
  (req, res, next) => {
    console.log("File Thedhi Kondirukirom");
    next();
  },
  (req, res) => {
    res.send("Thediya File Kedaithu Vithadhu");
  },
);

module.exports = router;
