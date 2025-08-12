import React, { useState,useEffect, useMemo } from "react";
import { AppstoreOutlined, MailOutlined, SettingOutlined } from '@ant-design/icons';
import { Form, Input, Button,Checkbox,Alert,Menu,notification,List, Avatar,Table,Drawer,Modal,Tag ,Space,Select ,DatePicker } from 'antd';
import { Link, useNavigate, useLocation } from "react-router-dom";
import moment from 'moment';

import Header from '../commpont/Header';
import UserMenu from '../commpont/Menu';

import Footer from '../commpont/Footer';
import '../style.css';
import {back_url} from '../commpont/util'; 
 
  
function Home() {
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


  //新增保存
  const reserve = async(examNumber) => {
    var now_student=window.localStorage.getItem("now_student");
    now_student=JSON.parse(now_student);
    var data={
      "examNumber":examNumber,
      "uid":now_student.uid
    };
    const response = await fetch(back_url+"/grades", {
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
        setTimeout(function(){window.location.reload();},1000);
      }else{
        openNotificationWithIcon('error',data.message);
      }
    })
    .catch(error => {console.log(error);});
  };



 

  useEffect(async ()=>{
    var now_student=window.localStorage.getItem("now_student");
    now_student=JSON.parse(now_student);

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
        var end_bl=true;
        if(isWithinDateRange(element.endTime)){
          end_bl=false;
        }
        now_exam_list.push({...element,"end_bl":end_bl});
      });
      var nowgradess=await fetch(back_url+"/grades/student", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({"uid":now_student.uid}),
        }).then( response => {
          var res=response.json();
          return res;
      });
      console.log(nowgradess);
      var now_exam_list_two=[];
      now_exam_list.forEach(exam=>{
        var yd=false;
        nowgradess.gradesList.forEach(grades=>{
          if(exam.examNumber==grades.examNumber){
            yd=true;
          }
        });
        now_exam_list_two.push({...exam,"yd":yd});
      });
     
      setExamList(now_exam_list_two);
    })
    .catch(error => {console.log(error);});

  },[]);





  return (
    <div>
      <Header/>

      <div className="admin_body">
        <div>
          <UserMenu/>
        </div>
        <div className="admin_main">
          <h2>Reserved Exam</h2>

          <div className="table_box">
            <Table dataSource={examList}>
                <Column title="Exam Name" dataIndex="name" key="name" />
                <Column title="ClassRoom " dataIndex="classroom" key="classroom" render={ (classroom) => classroom.buildingName+"-"+classroom.name}/>
                <Column title="Start Time" dataIndex="startTime" key="startTime" render={(startTime)=>formatDate(startTime)}/>
                <Column title="Cut-off Time" dataIndex="endTime" key="endTime" render={(endTime)=>formatDate(endTime)}/>
                <Column title="Invigilator" dataIndex="user" key="name" render={ (user) => user.name}/>

                <Column
                  title="Operations"
                  key="action"
                  render={(_, record) => (
                    <Space size="middle">
                        {record.yd
                          ?<Button disabled >On Reserve</Button> 
                          :record.end_bl?
                          <Button disabled >Time is over</Button> 
                          :
                          <Button onClick={(e)=>{reserve(record.examNumber)}}>Register For Examination</Button> 
                        }
                    </Space>
                  )}
                />
              </Table>
          </div>
        </div>
      </div>


      <Footer/>
    </div>
  );
}

export default Home;