import logo from './logo.svg';
import React, { useState,useEffect, useMemo } from "react";
import { BrowserRouter as Router, Route ,Routes} from "react-router-dom";
import Login from './page/Login';
import Register from './page/Register';
import Home from './page/Home';
import Reserved from './page/Reserved';
import Conserje from './page/Conserje';
import AdministratorHome from './page/Administrator/Home';
import AdministratorSubject from './page/Administrator/Subject';
import AdministratorExam from './page/Administrator/Exam';
import AdministratorStudent from './page/Administrator/Student';
import AdministratorTeacher from './page/Administrator/Teacher';
import AdministratorGrades from './page/Administrator/Grades';

import TeacherHome from './page/Teacher/Exam';
import TeacherGrades from './page/Teacher/Grades';
import TeacherChange from './page/Teacher/Change';

function App() {
  
  return (
    <div className="App">
      <Router>
            <Routes>
                <Route exact path="/" element={<Home/>} />
                <Route exact path="/reserved" element={<Reserved/>} />

                <Route exact path="/register" element={<Register/>} />
                <Route exact path="/login" element={<Login/>} />
                <Route exact path="/Administrator" element={<AdministratorHome/>} />
                <Route exact path="/Administrator/subject" element={<AdministratorSubject/>} />
                <Route exact path="/Administrator/exam" element={<AdministratorExam/>} />
                <Route exact path="/Administrator/student" element={<AdministratorStudent/>} />
                <Route exact path="/Administrator/teacher" element={<AdministratorTeacher/>} />
                <Route exact path="/Administrator/grades" element={<AdministratorGrades/>} />
                <Route exact path="/Teacher" element={<TeacherHome/>} />
                <Route exact path="/Teacher/grades" element={<TeacherGrades/>} />
                <Route exact path="/Teacher/change" element={<TeacherChange/>} /> 
                <Route exact path="/Conserje" element={<Conserje/>} /> 
                
            </Routes> 
          </Router>
    </div>
  );
}

export default App;
