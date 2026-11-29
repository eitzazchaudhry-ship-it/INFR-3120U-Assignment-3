// app.js - sets up Express and connects everything together
require('dotenv').config(); // loads .env values into process.env
const createError = require('http-errors');
const express = require('express');
const path = require('path');
const logger = require('morgan');
const connectDB = require('./config/db');

const indexRouter = require('./routes/index');
const assignmentsRouter = require('./routes/assignments');

const app = express();

connectDB(); // connect to MongoDB (config/db.js)

// EJS view engine
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.urlencoded({ extended: true })); // lets us read form data from req.body
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/assignments', assignmentsRouter);

// unmatched URLs become a 404
app.use((req, res, next) => {
  next(createError(404));
});

// error handler: renders the error page
app.use((err, req, res, next) => {
  // invalid form data is a client error
  if (err.name === 'ValidationError' || err.name === 'CastError') err.status = 400;
  res.locals.message = err.message;
  // full stack trace only in development
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  res.status(err.status || 500);
  res.render('error', { title: 'Error' });
});

module.exports = app;