import React from 'react';
import { AppstoreOutlined, MailOutlined, SettingOutlined } from '@ant-design/icons';
import { Menu } from 'antd';
const items = [
  {
    key: 'sub2',
    label: 'Conserje Management',
    icon: <AppstoreOutlined />,
    children: [
      {
        key: '1',
        label: 'Today is class schedule',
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
const ConserjeMenu = () => {
  const onClick = (e) => {
    var url="http://localhost:3000";
    if(e.key==1){
      url+="/Conserje";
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
export default ConserjeMenu;
