const express = require("express");
const path = require("node:path");

const router = express.Router();

router.get(["/", "/index", "/index.html"], (req, res) => {
  res
    .status(200)
    .sendFile(path.join(__dirname, "..", "view", "subDirectory", "index.html"));
});

router.get(["/about", "/about.html"], (req, res) => {
  res
    .status(200)
    .sendFile(path.join(__dirname, "..", "view", "subDirectory", "about.html"));
});

module.exports = router;
