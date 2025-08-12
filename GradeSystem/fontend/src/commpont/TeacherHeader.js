import React, { useState,useEffect, useMemo } from "react";
import { Form, Input, Button,Checkbox,Alert,Menu,notification,List, Avatar } from 'antd';
import { Link, useNavigate, useLocation } from "react-router-dom";
import '../style.css';

function Header() {
    const { SubMenu } = Menu;
    const location = useLocation();
    const navigate=useNavigate();
    const [bl,setBl]=useState(false);
    const [name,setname]=useState("");

    const openNotificationWithIcon = (type,title,text) => {
      notification[type]({
        message: title,
        description:text,
      });
    };

    const OpenProfile = () =>{
      window.location.href="/profile";
    }
  

    useEffect(()=>{
      var now_teacher=window.localStorage.getItem("now_teacher");
      if(now_teacher){
        now_teacher=JSON.parse(now_teacher);
        setBl(true);
        setname(now_teacher.name);
      }else{
        window.location.href="/login";
      }
    },[]);
    
    const loginOut=e=>{
      window.localStorage.removeItem("now_teacher");
      openNotificationWithIcon('success','User',"Log out successfully!");
      setTimeout(function(){
        window.location.href="/login";
      },2000);
    }



    return(
        <Menu  mode="horizontal" >
            <span className="icon_title"> 
            Student Achievement Management system - Teacher          
            </span>
            {bl?(
              <SubMenu title={"Hello!"+name} key="alipay" style={{position:"absolute",right: "1vw"}}>
                <Menu.Item onClick={loginOut}>Login Out</Menu.Item>
              </SubMenu>
            ):(
              <span>Register</span>
            )}
      </Menu>
    )
}

export default Header;