import React, { useState,useEffect, useMemo } from "react";
import { Form, Input, Button,Checkbox,notification } from 'antd';
import bcryptjs from 'bcryptjs';
import '../style.css';
import Header from '../commpont/UserHeader';
import Footer from '../commpont/Footer';
import {back_url} from '../commpont/util';

function Register() {
  const [userName,setuserName]=useState("");
  const [name,setName]=useState("");
  const [password,setPassword]=useState("");
  const [repassword,setRepassword]=useState("");

  const openNotificationWithIcon = (type,title,text) => {
    notification[type]({
      message: title,
      description:text,
    });
  };

  const isStrongPassword = (password) => {
    const minLength = 8;
   
    return (
      password.length >= minLength
    );
  }


  let handleSubmit = async e => {
    e.preventDefault();
    if(userName!="" && password!="" && repassword!="" && name!=""){
      if(repassword==password){
          if(isStrongPassword(password)){
            try {
              var data={
                "username":userName,
                "name":name,
                "password":password,
                "role":"student"
              };
              const response = await fetch(back_url+"/user/register", {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
              }).then(response => {
                return response.json();
              }) .then(data => {
                if(data.code==200){
                  openNotificationWithIcon('success',data.message);
                  window.location.href="./login";
                }else{
                  openNotificationWithIcon('error',data.message);
                }
              })
              .catch(error => {console.log(error);});
            } catch (error) {
              console.error('Error:', error);
            }
          }else{
            openNotificationWithIcon('error','Register Tips','The password must be at least 8 characters long and contain at least one digit, one uppercase letter, one lowercase letter, and one special character.');
          }
      }else{
        openNotificationWithIcon('error','Register Tips','The two passwords must be the same!');
      }
    }else{
      openNotificationWithIcon('error','Register Tips','The registration information cannot be empty');
    }
  };

  return (
    <div>
      <Header/>
      <div className="form_box">
        <h2>Student Register</h2>
        <Form layout="inline">
          <Form.Item>
              <Input
                placeholder="Name"
                onChange={e=>setName(e.target.value)}
              />
          </Form.Item>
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
              <Input
                type="password"
                placeholder="Re-Password"
                onChange={e=>setRepassword(e.target.value)}
              />
          </Form.Item>
          <Form.Item>
            <Button type="primary" className="register-form-button"  onClick={handleSubmit}>
              Register
            </Button>
            Or <a href="/">Back Login!</a>
          </Form.Item>
        </Form>
      </div>
      <Footer/>
    </div>
  );
}

export default Register;