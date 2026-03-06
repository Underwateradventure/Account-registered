const createError = require('http-errors');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
let mongoose = require('mongoose');
const bodyParser = require('body-parser');

//set up default mongoose connection
let mongoDBURL = 'mongodb://localhost:27017/validate'
mongoose.connect(mongoDBURL).then(()=>{
    console.log("Database connected");
}).catch((err)=>{
    console.log("error when connecting to database " + err);
});


const app = express();

// view engine setup
// app.set('views', path.join(__dirname, 'views'));
// app.set('view engine', 'jade');


app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
// app.use(express.static(path.join(__dirname, 'public')));


// parse application/x-www-form-urlencoded
app.use(bodyParser.urlencoded())

// parse application/json
app.use(bodyParser.json())

const routes = require('./routes');

app.use('/', routes);

//app.use('/users', usersRouter);

 // catch 404 and forward to error handler
// app.use(function(req, res, next) {
//    next(createError(404));
//  });

// // error handler
// app.use(function(err, req, res, next) {
//   // set locals, only providing error in development
//   res.locals.message = err.message;
//   res.locals.error = req.app.get('env') === 'development' ? err : {};

//   // render the error page
//   res.status(err.status || 500);
//   res.render('error');
// });

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>{
  console.log("App is running on port " + PORT)
});

