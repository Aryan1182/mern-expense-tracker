import React, { useState } from 'react';
import { Outlet } from "react-router-dom";

import { styles } from "../assets/dummyStyles";
import Navbar from "./navbar";
import Sidebar from "./sidebar"; // 1. YOU WERE MISSING THIS IMPORT

const Layout = ({ onLogout, user }) => {
  // 2. YOU WERE MISSING THIS STATE (Caused a fatal crash)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className={styles.layout.root}>
      <Navbar user={user} onLogout={onLogout} />
      
      {/* 3. Passing the state down safely */}
      <Sidebar 
        user={user} 
        isCollapsed={sidebarCollapsed} 
        setIsCollapsed={setSidebarCollapsed}
      />
      
      {/* 4. YOU WERE MISSING THE OUTLET (Dashboard wouldn't show without this) */}
      <main className={styles.layout.mainContainer(sidebarCollapsed)}>
        <Outlet /> 
      </main>
    </div>
  );
};

export default Layout;