import React, { useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';
import { Link } from 'react-router-dom';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import logo from '../../images/logo.svg';

/*
  Color system
  ─────────────────────────────────────
  Header bg    : #65b5af  (brand mint)
  Sidebar bg   : #0f2d2f  (brand dark)
  Accent/active: #65b5af  — same mint used as active highlight in sidebar
                            → visually ties the two surfaces together
  ─────────────────────────────────────
*/

const AdminHeader = ({ onToggleSidebar }) => {
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenu = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        backgroundColor: '#65b5af',
        borderBottom: '1px solid rgba(0,0,0,0.08)',
        zIndex: 1201,
      }}
    >
      <Toolbar sx={{ minHeight: 64, gap: 1 }}>
        {/* Hamburger */}
        <IconButton
          edge="start"
          aria-label="toggle sidebar"
          onClick={onToggleSidebar}
          sx={{
            color: '#ffffff',
            '&:hover': { backgroundColor: 'rgba(255,255,255,0.15)' },
          }}
        >
          <MenuIcon />
        </IconButton>

        {/* Site logo */}
        <Box
          component={Link}
          to="/admin-dashboard"
          sx={{
            display: 'flex',
            alignItems: 'center',
            ml: 0.5,
            textDecoration: 'none',
          }}
        >
          <img
            src={logo}
            alt="Kempsey Outdoors"
            style={{ height: 42, width: 'auto' }}
          />
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        {/* Avatar / user menu */}
        <IconButton
          aria-label="account menu"
          aria-controls="menu-appbar"
          aria-haspopup="true"
          onClick={handleMenu}
          sx={{
            p: 0.5,
            border: '2px solid rgba(255,255,255,0.6)',
            borderRadius: '50%',
            '&:hover': { borderColor: '#ffffff' },
          }}
        >
          <Avatar
            src="your-avatar-url.jpg"
            sx={{ width: 32, height: 32, bgcolor: '#0f2d2f', fontSize: 14 }}
          />
        </IconButton>

        <Menu
          id="menu-appbar"
          anchorEl={anchorEl}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          keepMounted
          transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          open={Boolean(anchorEl)}
          onClose={handleClose}
          sx={{ mt: '8px' }}
          PaperProps={{
            sx: {
              minWidth: 220,
              boxShadow: '0 4px 20px rgba(15,45,47,0.15)',
              borderRadius: 2,
            },
          }}
        >
          <Box sx={{ px: 2, py: 1.5, display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Avatar
              src="your-avatar-url.jpg"
              sx={{ width: 40, height: 40, bgcolor: '#65b5af' }}
            />
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#0f2d2f' }}>
                Hi, Admin
              </Typography>
              <Typography variant="caption" color="text.secondary">
                tecrdx@gmail.com
              </Typography>
            </Box>
          </Box>
          <Divider />
          {/* <MenuItem onClick={handleClose} sx={{ py: 1 }}>
            <Button
              component={Link}
              to="/admin-dashboard/setting"
              sx={{
                justifyContent: 'flex-start',
                textTransform: 'none',
                width: '100%',
                color: '#0f2d2f',
                fontWeight: 400,
              }}
            >
              Account Settings
            </Button>
          </MenuItem>
          <Divider /> */}
          <MenuItem onClick={handleClose} sx={{ py: 1 }}>
            <Button
              component={Link}
              to="/logout"
              sx={{
                justifyContent: 'flex-start',
                textTransform: 'none',
                width: '100%',
                color: '#c0392b',
                fontWeight: 400,
              }}
            >
              Sign out
            </Button>
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default AdminHeader;
