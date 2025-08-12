import React, { useState,useEffect, useMemo } from "react";
import { Form, Input, Button,Checkbox,Alert,notification } from 'antd';
import bcryptjs from 'bcryptjs'; 
import Header from '../commpont/UserHeader';
import Footer from '../commpont/Footer';
import '../style.css';
import {back_url} from '../commpont/util';

  
function Login() {
  const [userName,setuserName]=useState("");
  const [password,setPassword]=useState("");

  const openNotificationWithIcon = (type,title,text) => {
    notification[type]({
      message: title,
      description:text,
    });
  };



  let handleSubmit = async e => {
    e.preventDefault();
    if(userName!="" && password!=""){
      try {
        var data={
          "username":userName,
          "password":password,
        };
        const response = await fetch(back_url+"/user/login", {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(data),
        }).then(response => {
          return response.json();
        }) .then(data => {
          console.log(data);
          if(data.code==200){
            openNotificationWithIcon('success',data.message);
            if(data.user.role=="student"){
              window.localStorage.setItem("now_student",JSON.stringify(data.user));
              window.location.href="./";
            }else if(data.user.role=="admin"){
              window.localStorage.setItem("now_admin",JSON.stringify(data.user));
              window.location.href="./Administrator";
            }else if(data.user.role=="teacher"){
              window.localStorage.setItem("now_teacher",JSON.stringify(data.user));
              window.location.href="./Teacher";
            }else if(data.user.role=="conserje"){
              window.localStorage.setItem("now_conserje",JSON.stringify(data.user));
              window.location.href="./Conserje";
            }
          }else{
            openNotificationWithIcon('error',data.message);
          }
        })
        .catch(error => {console.log(error);});
      } catch (error) {
        console.error('Error:', error);
      }
    }else{
      openNotificationWithIcon('error','Login Tips','The password and userName address cannot be empty');
    }
  };

  return (
    <div>
      <Header/>
      <div className="form_box">
        <h2>Login</h2>
        <Form layout="inline" >
          <Form.Item>
              <Input
                placeholder="userName"
                onChange={e=>setuserName(e.target.value)}
              />
          </Form.Item>
          <Form.Item>
              <Input
                type="password"
                placeholder="Password"
                onChange={e=>setPassword(e.target.value)}
              />
          </Form.Item>
          <Form.Item>
            <Button type="primary" className="login-form-button" onClick={handleSubmit}>
              Log in
            </Button>
            Or <a href="/register">register now!</a>
          </Form.Item>
        </Form>
      </div>
      <Footer/>
    </div>
  );
}

export default Login;