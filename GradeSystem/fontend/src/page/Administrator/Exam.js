import React, { useState,useEffect, useMemo } from "react";
import { AppstoreOutlined, MailOutlined, SettingOutlined } from '@ant-design/icons';
import { Form, Input, Button,Checkbox,Alert,Menu,notification,List, Avatar,Table,Drawer,Modal,Tag ,Space,Select ,DatePicker } from 'antd';
import { Link, useNavigate, useLocation } from "react-router-dom";
import moment from 'moment';

import Header from '../../commpont/AdministratorHeader';
import AdministratoMenu from '../../commpont/AdministratoMenu';

import Footer from '../../commpont/Footer';
import '../../style.css';
import {back_url} from '../../commpont/util';

  
function Exam() {
  const { Column, ColumnGroup } = Table;

  const [classRoom,setClassRoom]=useState("");
  const [invigilator,setInvigilator]=useState("");
  const [name,setName]=useState("");
  const [startTime,setStartTime]=useState();
  const [endTime,setEndTime]=useState();

  const [edClassRoom,setEdClassRoom]=useState("");
  const [edName,setEdName]=useState("");
  const [edExamNumber,setEdExamNumber]=useState(0);
  const [edStartTime,setEdStartTime]=useState();
  const [edEndTime,setEdEndTime]=useState();
  const [edInvigilator,setEdInvigilator]=useState("");


  const [examList,setExamList]=useState([]);
  const [classroomList,setClassroomList]=useState([]);
  const [teacherList,setTeacherList]=useState([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const navigate = useNavigate();
  

  
  const openNotificationWithIcon = (type,title,text) => {
    notification[type]({
      message: title,
      description:text,
    });
  };

  const showModal = () => {
    setIsModalOpen(true);
  };

  //转换时间
  function formatDate(isoString) {
    const date = new Date(isoString);
    const options = { year: 'numeric', month: '2-digit', day: '2-digit' };
    const formatter = new Intl.DateTimeFormat('zh-CN', options);
    return formatter.format(date);
  }
  //对比时间
  function isFirstDateLater(date1, date2) {
    var firstDate = new Date(date1);
    var secondDate = new Date(date2);
    return firstDate <= secondDate;
  }

  //新增保存
  const handleOk = async() => {
    if(name!="" && classRoom!="" && invigilator && startTime && endTime){
      if(isFirstDateLater(startTime.$d,endTime.$d)){
        var data={
          "name":name,
          "cid":classRoom,
          "uid":invigilator,
          "startTime":startTime.$y+"-"+(startTime.$M+1)+"-"+startTime.$D,
          "endTime":endTime.$y+"-"+(endTime.$M+1)+"-"+endTime.$D
        };
        const response = await fetch(back_url+"/exam", {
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
            setIsModalOpen(false);
            setTimeout(function(){window.location.reload();},1000);
          }else{
            openNotificationWithIcon('error',data.message);
          }
        })
        .catch(error => {console.log(error);});
      }else{
        openNotificationWithIcon('error','Add Tips','The exam start time must be longer than the exam end time!');
      }
     
    }else{
      openNotificationWithIcon('error','Add Tips','The Exam Name and Invigilator and startTime and endTime and classRoom cannot be empty');
    }
  };

  //打开修改框
  const showEditModal = (examNumber,name,classRoom,startTime,endTime,uid) => {
    setEdExamNumber(examNumber);
    setEdName(name);
    setEdClassRoom(classRoom);
    // setEdStartTime(moment(new Date(startTime), 'YYYY-MM-DD'));
    // setEdEndTime(moment(new Date(endTime), 'YYYY-MM-DD'));
    setEdInvigilator(uid);
    setIsEditModalOpen(true);
  };

  //修改保存
  const handleEditOk = async() => {
    if(edName!="" && edClassRoom!="" && edInvigilator && edStartTime && edEndTime){
      if(isFirstDateLater(edStartTime.$d,edEndTime.$d)){
        var data={
          "name":edName,
          "cid":edClassRoom,
          "uid":edInvigilator,
          "startTime":edStartTime.$y+"-"+(edStartTime.$M+1)+"-"+edStartTime.$D,
          "endTime":edEndTime.$y+"-"+(edEndTime.$M+1)+"-"+edEndTime.$D,
          "examNumber":edExamNumber
        };
        const response = await fetch(back_url+"/exam", {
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
            setIsEditModalOpen(false);
            setTimeout(function(){window.location.reload();},1000);
          }else{
            openNotificationWithIcon('error',data.message);
          }
        })
        .catch(error => {console.log(error);});
      }else{
        openNotificationWithIcon('error','Edit Tips','The exam start time must be longer than the exam end time!');
      }
     
    }else{
      openNotificationWithIcon('error','Edit Tips','The Exam Name and Invigilator and startTime and endTime and classRoom cannot be empty');
    }
  };

  //删除数据
  const deleteData = async(examNumber) => {
    var bl=window.confirm("Are you sure you want to delete this record?");
    if(bl){
      var data={
        "examNumber":examNumber
      };
      const response = await fetch(back_url+"/exam", {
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
    const response = await fetch(back_url+"/exam", {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    }).then(response => {
      return response.json();
    }) .then(data => {
      // console.log(data);
      setExamList(data.examList);
    })
    .catch(error => {console.log(error);});

    const classroom = await fetch(back_url+"/classroom", {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    }).then(response => {
      return response.json();
    }) .then(data => {
      let now_class_room_list=[];
      data.classroomList.forEach(element => {
        now_class_room_list.push({"label":element.buildingName+"-"+element.name,"value":element.cid});
      });
      setClassroomList(now_class_room_list);
    })
    .catch(error => {console.log(error);});

    await fetch(back_url+"/teacher", {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    }).then(response => {
      return response.json();
    }) .then(data => {
      let nowUserList=[];
      data.teacherList.forEach(element => {
        nowUserList.push({"label":element.name,"value":element.uid});
      });
      setTeacherList(nowUserList);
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
          <h2>Exam Management</h2>
          
          <div className="add_box">
            <Button type="primary" onClick={showModal}>
              + Add Exam
            </Button>
          </div>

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
                      <Button type="link" onClick={(e)=>{showEditModal(record.examNumber,record.name,record.cid,record.startTime,record.endTime,record.uid)}}>Edit</Button>
                      <Button type="link" onClick={(e)=>{deleteData(record.examNumber)}}>Delete</Button>
                    </Space>
                  )}
                />
              </Table>
          </div>
        </div>
      </div>

      {/* Add */}
      <Modal title="Add Exam" open={isModalOpen} onOk={handleOk}  onCancel={()=>{setIsModalOpen(false);}}>
        <p>
          <label>Exam Name:</label>
          <Input className="input"  value={name} onChange={(e) => {setName(e.target.value);}}/>
        </p>
        <p>
          <label>Class Room:</label>
          <Select
            className="input" 
            onChange={(value) => {
              setClassRoom(value);
            }}
            options={classroomList}
          />
        </p>
        <p>
          <label>Invigilator:</label>
          <Select
            className="input" 
            onChange={(value) => {
              setInvigilator(value);
            }}
            options={teacherList}
          />
        </p>
        <p>
          <label>Exam Start Time:</label>
          <DatePicker onChange={(date)=>{setStartTime(date)}} value={startTime} showTime={{
          hideDisabledOptions: true,
          defaultValue: moment('00:00:00', 'HH:mm:ss')
        }}
        format="YYYY-MM-DD HH:mm:ss"  className="input" />
        </p>
        <p>
          <label>Exam Cut-off Time:</label>
          <DatePicker onChange={(date)=>{setEndTime(date)}} value={endTime} showTime={{
          hideDisabledOptions: true,
          defaultValue: moment('00:00:00', 'HH:mm:ss')
        }}
        format="YYYY-MM-DD HH:mm:ss" className="input" />
        </p>  
        
      </Modal>
      

      {/* Edit  */}
      <Modal title="Edit Exam" open={isEditModalOpen} onOk={handleEditOk} onCancel={()=>{setEdExamNumber(0);setEdName("");setEdClassRoom("");setEdEndTime("");setEdInvigilator("");setEdStartTime("");setIsEditModalOpen(false);}}>
        <p>
          <label>Exam Name:</label>
          <Input className="input"  value={edName} onChange={(e) => {setEdName(e.target.value);}}/>
        </p>
        <p>
          <label>Class Room:</label>
          <Select
            className="input" 
            value={edClassRoom}
            onChange={(value) => {
              setEdClassRoom(value);
            }}
            options={classroomList}
          />
        </p>
        <p>
          <label>Invigilator:</label>
          <Select
            className="input"
            value={edInvigilator}
            onChange={(value) => {
              setEdInvigilator(value);
            }}
            options={teacherList}
          />
        </p>
        <p>
          <label>Exam Start Time:</label>
          <DatePicker onChange={(date)=>{setEdStartTime(date)}} value={edStartTime} showTime={{
          hideDisabledOptions: true,
          defaultValue: moment('00:00:00', 'HH:mm:ss')
        }}
        format="YYYY-MM-DD HH:mm:ss" className="input" />
        </p>
        <p>
          <label>Exam Cut-off Time:</label>
          <DatePicker onChange={(date)=>{setEdEndTime(date)}} value={edEndTime} showTime={{
          hideDisabledOptions: true,
          defaultValue: moment('00:00:00', 'HH:mm:ss')
        }}
        format="YYYY-MM-DD HH:mm:ss" className="input" />
        </p>  
     </Modal>

      <Footer/>
    </div>
  );
}

export default Exam;