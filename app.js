// app.js - sets up Express and connects everything together
require('dotenv').config(); // loads .env values into process.env
const createError = require('http-errors');
const express = require('express');
const path = require('path');
const logger = require('morgan');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const passport = require('passport');
const connectDB = require('./config/db');
const configurePassport = require('./config/passport');

const indexRouter = require('./routes/index');
const authRouter = require('./routes/auth');
const assignmentsRouter = require('./routes/assignments');

const app = express();

connectDB(); // connect to MongoDB (config/db.js)
configurePassport(); // Google and GitHub login (config/passport.js)

// the hosting provider sits behind a proxy, so trust it for secure cookies
app.set('trust proxy', 1);

// EJS view engine
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.urlencoded({ extended: true })); // lets us read form data from req.body
app.use(express.static(path.join(__dirname, 'public')));

// sessions are stored in MongoDB so logins survive restarts
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: process.env.MONGO_URI }),
  cookie: { maxAge: 1000 * 60 * 60 * 24 * 7, secure: 'auto', sameSite: 'lax' }
}));
app.use(passport.initialize());
app.use(passport.session());

// every view can check currentUser to show or hide buttons
app.use((req, res, next) => {
  res.locals.currentUser = req.user || null;
  next();
});

app.use('/', indexRouter);
app.use('/', authRouter);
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
  res.locals.currentUser = req.user || null; // the error page uses the same header
  // full stack trace only in development
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  res.status(err.status || 500);
  res.render('error', { title: 'Error' });
});

module.exports = app;