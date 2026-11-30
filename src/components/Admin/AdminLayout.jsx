import React, { useState } from 'react';
import SidebarComponent from './AdminSidebar';
import AdminHeader from './AdminHeader';
import Footer from './AdminFooter';
import { Box } from '@mui/material';

const SIDEBAR_WIDTH = 250;
const SIDEBAR_COLLAPSED_WIDTH = 72;

const AdminLayout = ({ children }) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const handleToggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const sidebarWidth = isSidebarCollapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH;

  return (
    <Box sx={{ display: 'flex', height: '100vh', overflow: 'hidden', bgcolor: '#f5f6fa' }}>
      <SidebarComponent isSidebarCollapsed={isSidebarCollapsed} />
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          ml: `${sidebarWidth}px`,
          transition: 'margin-left 0.3s ease',
          minWidth: 0,
        }}
      >
        <AdminHeader onToggleSidebar={handleToggleSidebar} isSidebarCollapsed={isSidebarCollapsed} />
        <Box
          component="main"
          sx={{
            flex: 1,
            overflowY: 'auto',
            mt: '64px',
            p: 3,
          }}
        >
          {children}
        </Box>
        <Footer />
      </Box>
    </Box>
  );
};

export default AdminLayout;
