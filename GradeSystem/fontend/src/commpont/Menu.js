import React from 'react';
import { AppstoreOutlined, MailOutlined, SettingOutlined } from '@ant-design/icons';
import { Menu } from 'antd';
const items = [
  {
    key: 'sub2',
    label: 'Student Management',
    icon: <AppstoreOutlined />,
    children: [
      {
        key: '1',
        label: 'Reserved Exam',
      },
      {
        key: '2',
        label: 'My Reserved Exam',
      },
     
    ],
  },
  {
    type: 'divider',
  },
  // {
  //   key: 'sub4',
  //   label: 'Settings',
  //   icon: <SettingOutlined />,
  //   children: [
  //     { key: '3', label: 'Modify My Information' }
  //   ],
  // },
];
const UserMenu = () => {
  const onClick = (e) => {
    var url="http://localhost:3000";
    if(e.key==1){
      url+="/";
    }else if(e.key==2){
      url+="/reserved";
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
export default UserMenu;
