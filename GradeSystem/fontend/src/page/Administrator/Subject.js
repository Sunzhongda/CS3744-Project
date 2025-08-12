import React, { useState,useEffect, useMemo } from "react";
import { AppstoreOutlined, MailOutlined, SettingOutlined } from '@ant-design/icons';
import { Form, Input, Button,Checkbox,Alert,Menu,notification,List, Avatar,Table,Drawer,Modal,Tag ,Space,Select  } from 'antd';
import { Link, useNavigate, useLocation } from "react-router-dom";
import Header from '../../commpont/AdministratorHeader';
import AdministratoMenu from '../../commpont/AdministratoMenu';

import Footer from '../../commpont/Footer';
import '../../style.css';
import {back_url} from '../../commpont/util';

  
function Subject() {
  const { Column, ColumnGroup } = Table;

  const [name,setName]=useState("");

  const [edName,setEdName]=useState("");
  const [edSid,setEdSid]=useState(0);


  const [subjectList,setSubjectList]=useState([]);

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

  //新增保存
  const handleOk = async() => {
    if(name!=""){
      var now_admin=window.localStorage.getItem("now_admin");
      now_admin=JSON.parse(now_admin);
      var data={
        "name":name,
        "uid":now_admin.uid
      };
      const response = await fetch(back_url+"/subject", {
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
      openNotificationWithIcon('error','Add Tips','The Subject Name cannot be empty');
    }
  };

  //打开修改框
  const showEditModal = (sid,name) => {
    setEdSid(sid);
    setEdName(name);
    setIsEditModalOpen(true);
  };
  //修改保存
  const handleEditOk = async() => {
    if(edName!="" && edSid!=0){
      var data={
        "name":edName,
        "sid":edSid
      };
      const response = await fetch(back_url+"/subject", {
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
          setIsModalOpen(false);
          setTimeout(function(){window.location.reload();},1000);
        }else{
          openNotificationWithIcon('error',data.message);
        }
      })
      .catch(error => {console.log(error);});
    }else{
      openNotificationWithIcon('error','Add Tips','The Subject Name cannot be empty');
    }
    setIsEditModalOpen(false);
  };

  //删除数据
  const deleteData = async(sid) => {
    var bl=window.confirm("Are you sure you want to delete this record?");
    if(bl){
      var data={
        "sid":sid
      };
      const response = await fetch(back_url+"/subject", {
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
    const response = await fetch(back_url+"/subject", {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    }).then(response => {
      return response.json();
    }) .then(data => {
      // console.log(data);
      setSubjectList(data.subjectList);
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
          <h2>Subject Management</h2>
          
          <div className="add_box">
            <Button type="primary" onClick={showModal}>
              + Add Subject
            </Button>
          </div>

          <div className="table_box">
            <Table dataSource={subjectList}>
                <Column title="Subject Number" dataIndex="name" key="name" />
                <Column title="Founder" dataIndex="user" key="name" render={ (user) => user.name}/>

                <Column
                  title="Operations"
                  key="action"
                  render={(_, record) => (
                    <Space size="middle">
                      <Button type="link" onClick={(e)=>{showEditModal(record.sid,record.name)}}>Edit</Button>
                      <Button type="link" onClick={(e)=>{deleteData(record.sid)}}>Delete</Button>
                    </Space>
                  )}
                />
              </Table>
          </div>
        </div>
      </div>

      {/* Add */}
      <Modal title="Add Subject" open={isModalOpen} onOk={handleOk}  onCancel={()=>{setIsModalOpen(false);}}>
      
        <p>
          <label>Subject Name:</label>
          <Input className="input"  value={name} onChange={(e) => {setName(e.target.value);}}/>
        </p>
          
        
      </Modal>
      

      {/* Edit  */}
      <Modal title="Edit Subject" open={isEditModalOpen} onOk={handleEditOk} onCancel={()=>{setEdSid(0);setEdName("");setIsEditModalOpen(false);}}>
        <p>
            <label>Subject Name:</label>
            <Input  className="input" value={edName} onChange={(e) => {setEdName(e.target.value);}}/>
        </p>
     </Modal>

      <Footer/>
    </div>
  );
}

export default Subject;