import React, { useState,useEffect, useMemo } from "react";
import { AppstoreOutlined, MailOutlined, SettingOutlined } from '@ant-design/icons';
import { Form, Input, Button,Checkbox,Alert,Menu,notification,List, Avatar,Table,Drawer,Modal,Tag ,Space,Select  } from 'antd';
import { Link, useNavigate, useLocation } from "react-router-dom";
import Header from '../../commpont/TeacherHeader';
import TeacherMenu from '../../commpont/TeacherMenu';

import Footer from '../../commpont/Footer';
import '../../style.css';
import {back_url} from '../../commpont/util';

  
function Change() {
  const { Column, ColumnGroup } = Table;

  const [examName,setExamName]=useState("");
  const [gradesList,setChangeList]=useState([]);

  const [username,setUserName]=useState("");
  const [name,setName]=useState("");
  const [password,setPassword]=useState("");

  const navigate = useNavigate();
  
   

  const openNotificationWithIcon = (type,title,text) => {
    notification[type]({
      message: title,
      description:text,
    });
  };

  const save = async()=>{
    if(name!="" && username!="" && password!=""){
      var now_teacher=window.localStorage.getItem("now_teacher");
      now_teacher=JSON.parse(now_teacher);
      var data={
        "uid":now_teacher.uid,
        "name":name,
        "username":username,
        "password":password
      };
      const response = await fetch(back_url+"/teacher/me", {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      }).then(response => {
        return response.json();
      }) .then(data => {
        if(data.code==200){
          openNotificationWithIcon('success',data.message);
          setTimeout(function(){ window.localStorage.removeItem("now_teacher"); window.location.href="/login";},1000);
        }else{
          openNotificationWithIcon('error',data.message);
        }
      })
      .catch(error => {console.log(error);});
    }else{
      openNotificationWithIcon('error','Add Tips','The Teacher Name and User Name and PassWord cannot be empty');
    }
  };

  
  useEffect(async ()=>{
    var now_teacher=window.localStorage.getItem("now_teacher");
    now_teacher=JSON.parse(now_teacher);
    console.log(now_teacher);
    setName(now_teacher.name);
    setUserName(now_teacher.username);
    setPassword(now_teacher.password);
  },[]);





  return (
    <div>
      <Header/>

      <div className="admin_body">
        <div>
          <TeacherMenu/>
        </div>
        <div className="admin_main">
          <h2>Modify Teacher Information</h2>
          <div className="edit_form">
            <p>
              <label>Teacher Name:</label>
              <Input className="input"  value={name} onChange={(e) => {setName(e.target.value);}}/>
            </p>
            <p>
              <label>User Name:</label>
              <Input  className="input" value={username} onChange={(e) => {setUserName(e.target.value);}}/>
            </p>
            <p>
              <label>PassWord:</label>
              <Input  className="input" value={password} onChange={(e) => {setPassword(e.target.value);}}/>
            </p>
            <p>
              <Button type="primary" onClick={save}>Save</Button>
            </p>
          </div>
        </div>
      </div>

      <Footer/>
    </div>
  );
}

export default Change;