import React from 'react';
import { AppstoreOutlined, MailOutlined, SettingOutlined } from '@ant-design/icons';
import { Menu } from 'antd';
const items = [
  {
    key: 'sub2',
    label: 'Teacher Management',
    icon: <AppstoreOutlined />,
    children: [
      {
        key: '1',
        label: 'My Exam Management',
      },
      {
        key: '2',
        label: 'Exam Grades Management',
      },
     
    ],
  },
  {
    type: 'divider',
  },
  {
    key: 'sub4',
    label: 'Settings',
    icon: <SettingOutlined />,
    children: [
      { key: '3', label: 'Modify Teacher Information' }
    ],
  },
];
const TeacherMenu = () => {
  const onClick = (e) => {
    var url="http://localhost:3000/Teacher";
    if(e.key==1){
      url+="/";
    }else if(e.key==2){
      url+="/grades";
    }else if(e.key==3){
      url+="/change";
    }
    window.location.href=url;

  };
  return (
    <Menu
      onClick={onClick}
      style={{
        width: "20vw",
      }}
      defaultSelectedKeys={['1']}
      defaultOpenKeys={['sub1']}
      mode="inline"
      items={items}
    />
  );
};
export default TeacherMenu;
