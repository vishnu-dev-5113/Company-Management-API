const express = require("express");
const path = require("path");
const { logger } = require("./logs/logEvents");
const errorHandler = require("./middleware/errorHandler");
const cors = require("cors");

const port = process.env.PORT;
const app = express();

const whitelist = ["http://localhost:3000"];
const corsOptions = {
  origin: (origin, callback) => {
    if (whitelist.indexOf(origin) !== -1 || !origin) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  optionsSuccessStatus: 200,
};

// Custom middleware
app.use(logger);

//Third Party Middleware
app.use(cors(corsOptions));

// Inbuilt middleware
// To Support and access FORM Data send via client
app.use(express.urlencoded({ extended: false }));
// To Support and access JSON Data send via client
app.use(express.json());
// To give access to static files like css and script etc to client
app.use(express.static(path.join(__dirname, "public")));

// middleware for handle root level routes
app.use("/", require("./routes/root"));

// middleware for handle sub directory routes
app.use("/sub-directory", require("./routes/subDirectory"));

//middleware for handle employee routes
app.use("/employee", require("./routes/api/employee"));
//middleware for handle department routes
app.use("/department", require("./routes/api/department"));

app.all(/(.*)/, (req, res) => {
  if (req.accepts(".html")) {
    res.status(404).sendFile(path.join(__dirname, "view", "not-found.html"));
  } else if (req.accepts(".json")) {
    res.status(404).json({ error: "404 Not Found" });
  } else {
    res.type("txt").send("404 Not Found");
  }
});

app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server listen at PORT ${port}`);
});
