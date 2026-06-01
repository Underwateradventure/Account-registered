const jade = require('jade');
const createError = require('http-errors');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo')(session);
const app = express();

// ==============================
// DATABASE CONNECTION
// ==============================


let mongoDBURL = ""
mongoose.connect(mongoDBURL)

  .then(() => console.log(" Connected to database"))

  .catch(err => console.log(" DB Error:", err));

// ==============================
// MIDDLEWARE
// ==============================

app.use(logger('dev'));

app.use(express.json());

app.use(express.urlencoded({ extended: false }));

app.use(cookieParser());

// ==============================
// SESSION CONFIGURATION
// ==============================

app.set('trust proxy', 1);

app.use(cookieParser());

// app.set('trust proxy', 1) // trust first proxy

app.use(session({

  secret: process.env.SESSION || "fallback_secret",

  resave: false,
  saveUninitialized: true,
  cookie: {
    maxAge: 1000 * 60 * 60 * 24 * 7 // 7 days
  },
  store: new MongoStore({
    url: mongoDBURL,
    collection: 'sessionStore'
  })

}));

// ==============================
// ROUTES
// ==============================

const routes = require('./routes');

app.use('/', routes);

// ==============================
// ERROR HANDLING
// ==============================
// catch 404

app.use(function(req, res, next) {

  next(createError(404));

});

// error handler

app.use(function(err, req, res, next) {

  console.error(err);

  res.status(err.status || 500).json({

    message: err.message,

    error: req.app.get('env') === 'development' ? err : {}

  });

});

// ==============================
// SERVER
// ==============================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

  console.log(` App running on port ${PORT}`);

});
