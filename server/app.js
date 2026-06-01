const createError = require("http-errors");
const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const logger = require("morgan");

const v1Routes = require("./routes/v1/index");
const v2Routes = require("./routes/v2/index");

const app = express();

// view engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "jade");

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "build")));

app.use("/api/v1", v1Routes);
app.use("/api/v2", v2Routes);

app.get("*", (req, res) => {
  res.sendFile("client/index.html", { root: global });
});

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  console.log('404 Not Found: ' + req.originalUrl);
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render("error");
});

module.exports = app;
