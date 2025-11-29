// src/components/LoginForm.jsx
import React, { useState } from 'react';
import { Form, Input, Button, Card, Alert, Typography } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useLogin } from '../hooks/useAuth';

const { Title, Text } = Typography;

const LoginForm = () => {
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });
  
  const loginMutation = useLogin();
  
  const handleSubmit = (e) => {
    e.preventDefault();
    loginMutation.mutate(credentials);
  };
  
  const handleChange = (e) => {
    setCredentials(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      <Card 
        style={{ 
          width: 400, 
          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
          borderRadius: '10px'
        }}
      >
        <Title level={2} style={{ textAlign: 'center', marginBottom: 30 }}>
          Login
        </Title>
        
        {loginMutation.isError && (
          <Alert
            message="Login failed"
            description={loginMutation.error?.message || 'Invalid credentials'}
            type="error"
            style={{ marginBottom: 20 }}
          />
        )}
        
        <form onSubmit={handleSubmit}>
          <Form.Item>
            <Input
              prefix={<UserOutlined />}
              placeholder="Username"
              name="username"
              value={credentials.username}
              onChange={handleChange}
              size="large"
              required
            />
          </Form.Item>
          
          <Form.Item>
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              size="large"
              required
            />
          </Form.Item>
          
          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loginMutation.isPending}
              size="large"
              style={{ width: '100%' }}
            >
              {loginMutation.isPending ? 'Logging in...' : 'Login'}
            </Button>
          </Form.Item>
        </form>
        
        <div style={{ 
          background: '#f5f5f5', 
          padding: '15px', 
          borderRadius: '5px',
          marginTop: '20px'
        }}>
          <Text strong>Demo Credentials:</Text>
          <div style={{ marginTop: '8px' }}>
            <Text code>Username: kminchelle</Text>
            <br />
            <Text code>Password: 0lelplR</Text>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default LoginForm;