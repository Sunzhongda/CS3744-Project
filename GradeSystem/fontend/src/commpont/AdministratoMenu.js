import React from 'react';
import { AppstoreOutlined, MailOutlined, SettingOutlined } from '@ant-design/icons';
import { Menu } from 'antd';
const items = [
  {
    key: 'sub2',
    label: 'Administrator Management',
    icon: <AppstoreOutlined />,
    children: [
      {
        key: '1',
        label: 'Classroom Management',
      },
      {
        key: '2',
        label: 'Subject Management',
      },
      {
        key: 'sub3',
        label: 'User Management',
        children: [
          {
            key: '3',
            label: 'Student Management',
          },
          {
            key: '4',
            label: 'Teacher Management',
          },
        ],
      },
      {
        key: '5',
        label: 'Exam Management',
      },
      {
        key: '6',
        label: 'Student Grades Management',
      },
    ],
  },
  {
    type: 'divider',
  },

];
const AdministratoMenu = () => {
  const onClick = (e) => {
    var url="http://localhost:3000/Administrator";
    if(e.key==1){
      url+="/";
    }else if(e.key==2){
      url+="/subject";
    }else if(e.key==3){
      url+="/student";
    }else if(e.key==4){
      url+="/teacher";
    }else if(e.key==5){
      url+="/exam";
    }else if(e.key==6){
      url+="/grades";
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
export default AdministratoMenu;
