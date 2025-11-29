// import { NavLink } from "react-router-dom";

// const Header = () => {
//     return (
//         <header>
//             <h3>logo</h3>
//             <nav>
//                 <NavLink to="/">Home</NavLink>
//                 <NavLink to="/about">About</NavLink>
//             </nav>
//         </header>
//     );
// };

// export default Header;


// src/components/header.jsx
import React from 'react';
import { Layout, Button, Space, Typography } from 'antd';
import { useAuthStore } from '../store/authStore';
import { useNavigate } from 'react-router-dom';

const { Header: AntHeader } = Layout;
const { Title } = Typography;

const Header = () => {
  const { isAuthenticated, user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <AntHeader style={{ 
      background: '#fff', 
      boxShadow: '0 2px 8px #f0f1f2',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '0 24px'
    }}>
      <Title level={3} style={{ margin: 0, color: '#1890ff' }}>
        FAQ App
      </Title>
      
      {isAuthenticated && (
        <Space>
          <span>Welcome, {user?.firstName} {user?.lastName}</span>
          <Button type="primary" danger onClick={handleLogout}>
            Logout
          </Button>
        </Space>
      )}
    </AntHeader>
  );
};

export default Header;