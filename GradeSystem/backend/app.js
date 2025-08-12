var express = require('express');
var app = express();
var path=require("path");
var fs = require('fs');
//表单Post
var bodyParser = require('body-parser')
app.use(bodyParser.urlencoded({ extended: false }))

//请求Cors
const cors=require("cors");
app.use(bodyParser.json());

app.use(cors());
var that=this;



app.use(express.static(path.join(__dirname, 'static')));

const ClientRouter = require('./router/Client')
const TeacherRouter = require('./router/Teacher')

const ClassroomRouter = require('./router/Classroom')
const ExamRouter = require('./router/Exam')
const GradesRouter = require('./router/Grades')
const SubjectRouter = require('./router/Subject')

app.use('/user', ClientRouter)
app.use('/subject', SubjectRouter)
app.use('/classroom', ClassroomRouter)
app.use('/exam', ExamRouter)
app.use('/grades', GradesRouter)
app.use('/teacher', TeacherRouter)


var server = app.listen(3001, function () {
  var host = server.address().address;
  var port = server.address().port;
  console.log('Example app listening at http://%s:%s', host, port);
});

