import React, { useState,useEffect, useMemo } from "react";
import { AppstoreOutlined, MailOutlined, SettingOutlined } from '@ant-design/icons';
import { Form, Input, Button,Checkbox,Alert,Menu,notification,List, Avatar,Table,Drawer,Modal,Tag ,Space,Select  } from 'antd';
import { Link, useNavigate, useLocation } from "react-router-dom";
import Header from '../../commpont/AdministratorHeader';
import AdministratoMenu from '../../commpont/AdministratoMenu';

import Footer from '../../commpont/Footer';
import '../../style.css';
import {back_url} from '../../commpont/util';

  
function Home() {
  const { Column, ColumnGroup } = Table;

  const [buildingName,setBuildingName]=useState("A1");
  const [name,setName]=useState("");

  const [edBuildingName,setEdBuildingName]=useState("");
  const [edName,setEdName]=useState("");
  const [edCid,setEdCid]=useState(0);


  const [classroomList,setClassroomList]=useState([]);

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
    if(name!="" && buildingName!=""){
      var now_admin=window.localStorage.getItem("now_admin");
      now_admin=JSON.parse(now_admin);
      var data={
        "name":name,
        "buildingName":buildingName,
        "uid":now_admin.uid
      };
      const response = await fetch(back_url+"/classroom", {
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
      openNotificationWithIcon('error','Add Tips','The Classroom Number and Building Name cannot be empty');
    }
  };

  //打开修改框
  const showEditModal = (cid,name,buildingName) => {
    setEdCid(cid);
    setEdName(name);
    setEdBuildingName(buildingName);
    setIsEditModalOpen(true);
  };
  //修改保存
  const handleEditOk = async() => {
    if(edName!="" && edBuildingName!="" && edCid!=0){
      var now_admin=window.localStorage.getItem("now_admin");
      now_admin=JSON.parse(now_admin);
      var data={
        "name":edName,
        "buildingName":edBuildingName,
        "cid":edCid
      };
      const response = await fetch(back_url+"/classroom", {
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
      openNotificationWithIcon('error','Add Tips','The Classroom Number and Building Name cannot be empty');
    }
    setIsEditModalOpen(false);
  };

  //删除数据
  const deleteData = async(cid) => {
    var bl=window.confirm("Are you sure you want to delete this record?");
    if(bl){
      var data={
        "cid":cid
      };
      const response = await fetch(back_url+"/classroom", {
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
    const response = await fetch(back_url+"/classroom", {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    }).then(response => {
      return response.json();
    }) .then(data => {
      // console.log(data);
      setClassroomList(data.classroomList);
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
          <h2>Classroom Management</h2>
          
          <div className="add_box">
            <Button type="primary" onClick={showModal}>
              + Add Classroom
            </Button>
          </div>

          <div className="table_box">
            <Table dataSource={classroomList}>
                <Column title="Building Name" dataIndex="buildingName" key="buildingName" />
                <Column title="Classroom Number" dataIndex="name" key="name" />
                <Column title="Founder" dataIndex="user" key="name" render={ (user) => user.name}/>

                <Column
                  title="Operations"
                  key="action"
                  render={(_, record) => (
                    <Space size="middle">
                      <Button type="link" onClick={(e)=>{showEditModal(record.cid,record.name,record.buildingName)}}>Edit</Button>
                      <Button type="link" onClick={(e)=>{deleteData(record.cid)}}>Delete</Button>
                    </Space>
                  )}
                />
              </Table>
          </div>
        </div>
      </div>

      {/* Add */}
      <Modal title="Add Classroom" open={isModalOpen} onOk={handleOk}  onCancel={()=>{setIsModalOpen(false);}}>
      
        <p>
          <label>Building Name:</label>
          <Select
            defaultValue="A1"
            className="input" 
            onChange={(value) => {
              setBuildingName(value);
            }}
            options={[
              {
                value: 'A1',
                label: 'A1',
              },
              {
                value: 'A2',
                label: 'A2',
              },
              {value: 'A3',label: 'A3',},
              {value: 'A4',label: 'A4',},
              {value: 'A5',label: 'A5',},
              {value: 'B1',label: 'B1',},
              {value: 'B2',label: 'B2',},
              {value: 'C3',label: 'C3',},
              {value: 'D5',label: 'D5',},
              {value: 'E2',label: 'E2',},
              {value: 'E3',label: 'E3',}
            ]}
          />
        </p>
        <p>
          <label>Classroom Number:</label>
          <Input className="input"  value={name} onChange={(e) => {setName(e.target.value);}}/>
        </p>
          
        
      </Modal>
      

      {/* Edit  */}
      <Modal title="Edit Classroom" open={isEditModalOpen} onOk={handleEditOk} onCancel={()=>{setEdCid(0);setEdName("");setEdBuildingName("");setIsEditModalOpen(false);}}>
        <p>
          <label>Building Name:</label>
          <Select
            value={edBuildingName}
            className="input"
            onChange={(value) => {
              setEdBuildingName(value);
            }}
            options={[
              {
                value: 'A1',
                label: 'A1',
              },
              {
                value: 'A2',
                label: 'A2',
              },
              {value: 'A3',label: 'A3',},
              {value: 'A4',label: 'A4',},
              {value: 'A5',label: 'A5',},
              {value: 'B1',label: 'B1',},
              {value: 'B2',label: 'B2',},
              {value: 'C3',label: 'C3',},
              {value: 'D5',label: 'D5',},
              {value: 'E2',label: 'E2',},
              {value: 'E3',label: 'E3',}
            ]}
          />
        </p>

        <p>
            <label>Classroom Number:</label>
            <Input  className="input" value={edName} onChange={(e) => {setEdName(e.target.value);}}/>
        </p>
     </Modal>

      <Footer/>
    </div>
  );
}

export default Home;