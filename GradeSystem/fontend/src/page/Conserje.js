import React, { useState,useEffect, useMemo } from "react";
import { AppstoreOutlined, MailOutlined, SettingOutlined } from '@ant-design/icons';
import { Form, Input, Button,Checkbox,Alert,Menu,notification,List, Avatar,Table,Drawer,Modal,Tag ,Space,Select  } from 'antd';
import { Link, useNavigate, useLocation } from "react-router-dom";
import Header from '../commpont/ConserjeHeader';
import ConserjeMenu from '../commpont/ConserjeMenu';

import Footer from '../commpont/Footer';
import '../style.css';
import {back_url} from '../commpont/util';

  
function Conserje() {
  const { Column, ColumnGroup } = Table;

  const [examList,setExamList]=useState([]);


  const navigate = useNavigate();
  

  
  const openNotificationWithIcon = (type,title,text) => {
    notification[type]({
      message: title,
      description:text,
    });
  };


  //转换时间
  function formatDate(isoString) {
    const date = new Date(isoString);
    const options = { year: 'numeric', month: '2-digit', day: '2-digit' };
    const formatter = new Intl.DateTimeFormat('zh-CN', options);
    return formatter.format(date);
  }

  //判断当天时间是否在此内容中
  function isWithinDateRange(endDate) {
    const currentDate = new Date();
    const endDateMillis = new Date(endDate).getTime();
    const currentDateMillis = currentDate.getTime();
    return currentDateMillis <= endDateMillis;
  }


 

  useEffect(async ()=>{
    var now_conserje=window.localStorage.getItem("now_conserje");
    now_conserje=JSON.parse(now_conserje);

    const response = await fetch(back_url+"/exam", {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    }).then(async response => {
      return response.json();
    }) .then(async data => {
      var now_exam_list=[];
      data.examList.forEach(element => {
        if(isWithinDateRange(element.endTime)){
          now_exam_list.push({...element});
        }      
      });
      setExamList(now_exam_list);
    })
    .catch(error => {console.log(error);});

  },[]);





  return (
    <div>
      <Header/>

      <div className="admin_body">
        <div>
          <ConserjeMenu/>
        </div>
        <div className="admin_main">
          <h2>Reserved Exam</h2>

          <div className="table_box">
            <Table dataSource={examList}>
               
                  <div>
                    <Column title="Exam Name" dataIndex="name" key="name" />
                    <Column title="ClassRoom " dataIndex="classroom" key="classroom" render={ (classroom) => classroom.buildingName+"-"+classroom.name}/>
                    <Column title="Start Time" dataIndex="startTime" key="startTime" render={(startTime)=>formatDate(startTime)}/>
                    <Column title="Cut-off Time" dataIndex="endTime" key="endTime" render={(endTime)=>formatDate(endTime)}/>
                  </div>
                
              </Table>
          </div>
        </div>
      </div>


      <Footer/>
    </div>
  );
}

export default Conserje;