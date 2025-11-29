// import { React } from "react";
// import { Header } from "./header";
// import { Outlet } from "react-router-dom";
// import { Footer } from "./footer";

// const Loyout = () => {
//     return ( 
//         <>
//         <header/>
//         <Outlet/>
//         <footer/>
//         </>
//     );
// };

// export default Loyout;


// src/components/layout.jsx
import React from 'react';
import { Layout as AntLayout } from 'antd';
import Header from './header';
import { Outlet } from 'react-router-dom';

const { Content } = AntLayout;

const Layout = () => {
  return (
    <AntLayout style={{ minHeight: '100vh' }}>
      <Header />
      <Content>
        <Outlet />
      </Content>
    </AntLayout>
  );
};

export default Layout;