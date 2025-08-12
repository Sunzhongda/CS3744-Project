import React, { useState,useEffect, useMemo } from "react";
import { AppstoreOutlined, MailOutlined, SettingOutlined } from '@ant-design/icons';
import { Form, Input, Button,Checkbox,Alert,Menu,notification,List, Avatar,Table,Drawer,Modal,Tag ,Space,Select  } from 'antd';
import { Link, useNavigate, useLocation } from "react-router-dom";
import Header from '../../commpont/AdministratorHeader';
import AdministratoMenu from '../../commpont/AdministratoMenu';

import Footer from '../../commpont/Footer';
import '../../style.css';
import {back_url} from '../../commpont/util';

  
function Grades() {
  const { Column, ColumnGroup } = Table;


  const [examName,setExamName]=useState("");
  const [gradesList,setGradesList]=useState([]);


  const navigate = useNavigate();
  
    //转换时间
  function formatDate(isoString) {
      const date = new Date(isoString);
      const options = { year: 'numeric', month: '2-digit', day: '2-digit' };
      const formatter = new Intl.DateTimeFormat('zh-CN', options);
      return formatter.format(date);
  }
  function formatDate2(isoString) {
    const date = new Date(isoString);
    return date.getFullYear()+"-"+(date.getMonth()+1)+"-"+date.getDate()+" "+date.getHours()+":"+date.getMinutes()+":"+date.getSeconds();
}


  const openNotificationWithIcon = (type,title,text) => {
    notification[type]({
      message: title,
      description:text,
    });
  };

  //搜索
  const getSearch = async()=>{
    if(examName){
      var data={
        "examName":examName
      };
      await fetch(back_url+"/grades/adminFind", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      }).then(response => {
        return response.json();
      }) .then(data => {
        setGradesList(data.gradesList);
      })
      .catch(error => {console.log(error);});
    }else{
      await fetch(back_url+"/grades", {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      }).then(response => {
        return response.json();
      }) .then(data => {
        setGradesList(data.gradesList);
      })
      .catch(error => {console.log(error);});
    }
  }

  //删除数据
  const deleteData = async(gradesNumber) => {
    var bl=window.confirm("Are you sure you want to delete this record?");
    if(bl){
      var data={
        "gradesNumber":gradesNumber
      };
      const response = await fetch(back_url+"/grades", {
        method: 'DELETE',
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
    }
  }

  useEffect(async ()=>{
    const response = await fetch(back_url+"/grades", {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    }).then(response => {
      return response.json();
    }) .then(data => {
      console.log(data);
      setGradesList(data.gradesList);
    })
    .catch(error => {console.log(error);});

  },[]);





  return (
    <div>
      <Header/>

      <div className="admin_body">
        <div>
          <AdministratoMenu/>
        </div>
        <div className="admin_main">
          <h2>Grades Management</h2>
          
          <div className="search_box">
            <label>Exam Name:</label>
            <Input className="search_input" value={examName} onChange={(e) => {setExamName(e.target.value);}}/>
            <Button type="primary" onClick={getSearch}>Search</Button>
          </div>

          <div className="table_box">
            <Table dataSource={gradesList}>
                <Column title="Exam Name" dataIndex="exam" key="exam" render={ (exam) => exam.name}/>
                <Column title="Exam Start Time" dataIndex="exam" key="exam" render={ (exam) => formatDate(exam.startTime)}/>
                <Column title="Exam End Time" dataIndex="exam" key="exam" render={ (exam) => formatDate(exam.endTime)}/>
                <Column title="Grades Time" dataIndex="date" key="date" render={ (date) => formatDate2(date)} />
                <Column title="Grades Student" dataIndex="user" key="name" render={ (user) => user.name}/>

                <Column
                  title="Operations"
                  key="action"
                  render={(_, record) => (
                    <Space size="middle">
                      <Button type="link" onClick={(e)=>{deleteData(record.gradesNumber)}}>Delete</Button>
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

export default Grades;