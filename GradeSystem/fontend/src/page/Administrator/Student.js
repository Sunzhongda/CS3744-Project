import React, { useState,useEffect, useMemo } from "react";
import { AppstoreOutlined, MailOutlined, SettingOutlined } from '@ant-design/icons';
import { Form, Input, Button,Checkbox,Alert,Menu,notification,List, Avatar,Table,Drawer,Modal,Tag ,Space,Select  } from 'antd';
import { Link, useNavigate, useLocation } from "react-router-dom";
import Header from '../../commpont/AdministratorHeader';
import AdministratoMenu from '../../commpont/AdministratoMenu';

import Footer from '../../commpont/Footer';
import '../../style.css';
import {back_url} from '../../commpont/util';

  
function Student() {
  const { Column, ColumnGroup } = Table;

  const [username,setUserName]=useState("");
  const [name,setName]=useState("");
  const [password,setPassword]=useState("");

  const [edUserName,setEdUserName]=useState("");
  const [edName,setEdName]=useState("");
  const [edPassword,setEdPassword]=useState("");

  const [edUid,setEdUid]=useState(0);


  const [userList,setUserList]=useState([]);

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
    if(name!="" && username!="" && password!=""){
      var data={
        "name":name,
        "username":username,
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
          setIsModalOpen(false);
          setTimeout(function(){window.location.reload();},1000);
        }else{
          openNotificationWithIcon('error',data.message);
        }
      })
      .catch(error => {console.log(error);});
    }else{
      openNotificationWithIcon('error','Add Tips','The Student Name and User Name and PassWord cannot be empty');
    }
  };

  //打开修改框
  const showEditModal = (cid,name,username,password) => {
    setEdUid(cid);
    setEdName(name);
    setEdUserName(username);
    setEdPassword(password);
    setIsEditModalOpen(true);
  };
  //修改保存
  const handleEditOk = async() => {
    if(edName!="" && edUserName!="" && edUid!=0 && edPassword!=""){
      var now_admin=window.localStorage.getItem("now_admin");
      now_admin=JSON.parse(now_admin);
      var data={
        "name":edName,
        "username":edUserName,
        "uid":edUid,
        "password":edPassword
      };
      const response = await fetch(back_url+"/user", {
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
      openNotificationWithIcon('error','Edit Tips','The Student Name and User Name and PassWord cannot be empty');
    }
    setIsEditModalOpen(false);
  };

  //删除数据
  const deleteData = async(uid) => {
    var bl=window.confirm("Are you sure you want to delete this record?");
    if(bl){
      var data={
        "uid":uid
      };
      const response = await fetch(back_url+"/user", {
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
    const response = await fetch(back_url+"/user", {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    }).then(response => {
      return response.json();
    }) .then(data => {
      // console.log(data);
      setUserList(data.userList);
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
          <h2>Student Management</h2>
          
          <div className="add_box">
            <Button type="primary" onClick={showModal}>
              + Add Student
            </Button>
          </div>

          <div className="table_box">
            <Table dataSource={userList}>
                <Column title="Student Name" dataIndex="name" key="name" />
                <Column title="User Name" dataIndex="username" key="username" />
                <Column title="PassWord" dataIndex="password" key="password" />

                <Column
                  title="Operations"
                  key="action"
                  render={(_, record) => (
                    <Space size="middle">
                      <Button type="link" onClick={(e)=>{showEditModal(record.uid,record.name,record.username,record.password)}}>Edit</Button>
                      <Button type="link" onClick={(e)=>{deleteData(record.uid)}}>Delete</Button>
                    </Space>
                  )}
                />
              </Table>
          </div>
        </div>
      </div>

      {/* Add */}
      <Modal title="Add Student" open={isModalOpen} onOk={handleOk}  onCancel={()=>{setIsModalOpen(false);}}>
      
        <p>
          <label>Student Name:</label>
          <Input className="input"  value={name} onChange={(e) => {setName(e.target.value);}}/>
        </p>
        <p>
          <label>User Name:</label>
          <Input  className="input" value={username} onChange={(e) => {setUserName(e.target.value);}}/>
        </p>
        <p>
          <label>PassWord:</label>
          <Input  className="input" type="password" value={password} onChange={(e) => {setPassword(e.target.value);}}/>
        </p>
        
      </Modal>
      

      {/* Edit  */}
      <Modal title="Edit Student" open={isEditModalOpen} onOk={handleEditOk} onCancel={()=>{setEdUid(0);setEdName("");setEdUserName("");setEdPassword("");setIsEditModalOpen(false);}}>
        <p>
          <label>Student Name:</label>
          <Input className="input"  value={edName} onChange={(e) => {setEdName(e.target.value);}}/>
        </p>
        <p>
          <label>User Name:</label>
          <Input className="input" value={edUserName} onChange={(e) => {setEdUserName(e.target.value);}}/>
        </p>
        <p>
          <label>PassWord:</label>
          <Input className="input" value={edPassword} onChange={(e) => {setEdPassword(e.target.value);}}/>
        </p>
     </Modal>

      <Footer/>
    </div>
  );
}

export default Student;