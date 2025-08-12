import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Drawer, List, ListItem, ListItemIcon, ListItemText, Divider, Collapse, Box, Typography, Badge, useMediaQuery, ListItemButton } from '@mui/material';
import SettingsIcon from '@mui/icons-material/Settings';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import Header from './Header';
import menuItems from './menuItems';
import { FONT_FAMILY, LINK_COLOR, HOVER_BG, ACTIVE_BG, SIDEBAR_BG, SIDEBAR_BORDER } from '../Constant';
import LinearLoading from './reuse/LinearLoading';
import { useGetApiLoading } from '../hooks/useLoadingState';

function Layout({ children }) {
  const location = useLocation();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isMobile = useMediaQuery('(max-width:900px)');
  const isGetApiLoading = useGetApiLoading();

  // Keep Settings dropdown open if any settings subpage is active
  useEffect(() => {
    if ([
      '/ecommerce-setup',
      '/email-setup',
      '/settings',
      '/billing-usage',
      '/basic-setup',
    ].includes(location.pathname)) {
      setSettingsOpen(true);
    }
  }, [location.pathname]);

  const handleSettingsClick = () => setSettingsOpen((open) => !open);
  const handleDrawerToggle = () => setMobileOpen((open) => !open);

  const drawerContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <List sx={{ fontSize: 14, fontFamily: FONT_FAMILY }}>
        {menuItems.map((item, idx) =>
          item.section ? (
            <Typography key={item.section + idx} sx={{ fontSize: 12, color: '#888', fontWeight: 500, px: 2, pt: 2, pb: 0.5, textTransform: 'uppercase', letterSpacing: 0.5, fontFamily: FONT_FAMILY }}>
              {item.section}
            </Typography>
          ) : (
            <ListItem key={item.text} disablePadding>
              <ListItemButton
                component={Link}
                to={item.path}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  fontSize: 14,
                  color: LINK_COLOR,
                  fontFamily: FONT_FAMILY,
                  background: location.pathname === item.path ? ACTIVE_BG : 'transparent',
                  '&:hover': {
                    background: HOVER_BG,
                  },
                  '&, & .MuiListItemIcon-root': {
                    color: LINK_COLOR,
                  },
                }}
                onClick={() => isMobile && setMobileOpen(false)}
              >
                <ListItemIcon sx={{ color: LINK_COLOR, minWidth: 32 }}>{item.icon}</ListItemIcon>
                {item.badge ? (
                  <Badge badgeContent={item.badge} color="default" sx={{ '& .MuiBadge-badge': { fontSize: 10, minWidth: 18, height: 18, background: ACTIVE_BG, color: '#222', fontWeight: 600 } }}>
                    <ListItemText primary={item.text} primaryTypographyProps={{ fontSize: 14, fontWeight: 500, fontFamily: FONT_FAMILY }} />
                  </Badge>
                ) : (
                  <ListItemText primary={item.text} primaryTypographyProps={{ fontSize: 14, fontWeight: 500, fontFamily: FONT_FAMILY }} />
                )}
              </ListItemButton>
            </ListItem>
          )
        )}
      </List>
      <Box sx={{ flexGrow: 1 }} />
      <Divider sx={{ my: 1 }} />
      <List>
        <ListItem disablePadding>
          <ListItemButton
            onClick={handleSettingsClick}
            sx={{
              borderRadius: 2,
              color: LINK_COLOR,
              fontFamily: FONT_FAMILY,
              background: [
                '/ecommerce-setup',
                '/settings',
                '/billing-usage',
                '/basic-setup',
              ].includes(location.pathname)
                ? ACTIVE_BG
                : 'transparent',
              '&:hover': {
                background: HOVER_BG,
              },
              '&, & .MuiListItemIcon-root': {
                color: LINK_COLOR,
              },
            }}
          >
            <ListItemIcon sx={{ color: LINK_COLOR, minWidth: 32 }}><SettingsIcon fontSize="small" /></ListItemIcon>
            <ListItemText primary="Settings" primaryTypographyProps={{ fontSize: 14, fontWeight: 500, fontFamily: FONT_FAMILY }} />
            {settingsOpen ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
        </ListItem>
        <Collapse in={settingsOpen} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <ListItem disablePadding>
              <ListItemButton
                sx={{
                  pl: 4,
                  borderRadius: 2,
                  color: LINK_COLOR,
                  fontFamily: FONT_FAMILY,
                  background: location.pathname === '/ecommerce-setup' ? ACTIVE_BG : 'transparent',
                  '&:hover': {
                    background: HOVER_BG,
                  },
                  '&, & .MuiListItemIcon-root': {
                    color: LINK_COLOR,
                  },
                }}
                component={Link}
                to="/ecommerce-setup"
                onClick={() => isMobile && setMobileOpen(false)}
              >
                <ListItemText primary="Ecommerce Setup" primaryTypographyProps={{ fontSize: 14, fontWeight: 500, fontFamily: FONT_FAMILY }} />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton
                sx={{
                  pl: 4,
                  borderRadius: 2,
                  color: LINK_COLOR,
                  fontFamily: FONT_FAMILY,
                  background: location.pathname === '/email-setup' ? ACTIVE_BG : 'transparent',
                  '&:hover': {
                    background: HOVER_BG,
                  },
                  '&, & .MuiListItemIcon-root': {
                    color: LINK_COLOR,
                  },
                }}
                component={Link}
                to="/email-setup"
                onClick={() => isMobile && setMobileOpen(false)}
              >
                <ListItemText primary="Email Setup" primaryTypographyProps={{ fontSize: 14, fontWeight: 500, fontFamily: FONT_FAMILY }} />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton
                sx={{
                  pl: 4,
                  borderRadius: 2,
                  color: LINK_COLOR,
                  fontFamily: FONT_FAMILY,
                  background: location.pathname === '/billing-usage' ? ACTIVE_BG : 'transparent',
                  '&:hover': {
                    background: HOVER_BG,
                  },
                  '&, & .MuiListItemIcon-root': {
                    color: LINK_COLOR,
                  },
                }}
                component={Link}
                to="/billing-usage"
                onClick={() => isMobile && setMobileOpen(false)}
              >
                <ListItemText primary="Billing and Usage" primaryTypographyProps={{ fontSize: 14, fontWeight: 500, fontFamily: FONT_FAMILY }} />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton
                sx={{
                  pl: 4,
                  borderRadius: 2,
                  color: LINK_COLOR,
                  fontFamily: FONT_FAMILY,
                  background: location.pathname === '/basic-setup' ? ACTIVE_BG : 'transparent',
                  '&:hover': {
                    background: HOVER_BG,
                  },
                  '&, & .MuiListItemIcon-root': {
                    color: LINK_COLOR,
                  },
                }}
                component={Link}
                to="/basic-setup"
                onClick={() => isMobile && setMobileOpen(false)}
              >
                <ListItemText primary="Basic Setup" primaryTypographyProps={{ fontSize: 14, fontWeight: 500, fontFamily: FONT_FAMILY }} />
              </ListItemButton>
            </ListItem>
          </List>
        </Collapse>
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: SIDEBAR_BG, fontFamily: FONT_FAMILY }}>
      {/* Global Linear Loading Bar for GET APIs */}
      <LinearLoading show={isGetApiLoading} />
      <Header onMenuClick={handleDrawerToggle} />
      {/* Sidebar */}
      <Box component="nav" sx={{ width: { sm: 220 }, flexShrink: { sm: 0 } }} aria-label="sidebar">
        {/* Mobile drawer */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': {
              width: 220,
              boxSizing: 'border-box',
              background: SIDEBAR_BG,
              borderRight: `1px solid ${SIDEBAR_BORDER}`,
              pt: '84px',
              fontFamily: FONT_FAMILY,
            },
          }}
        >
          {drawerContent}
        </Drawer>
        {/* Desktop drawer */}
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': {
              width: 220,
              boxSizing: 'border-box',
              background: SIDEBAR_BG,
              borderRight: `1px solid ${SIDEBAR_BORDER}`,
              pt: '84px',
              fontFamily: FONT_FAMILY,
            },
          }}
          open
        >
          {drawerContent}
        </Drawer>
      </Box>
      {/* Main content */}
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', pt: 8, fontFamily: FONT_FAMILY }}>
        <Box sx={{ p: { xs: 1, sm: 4 } }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
}

export default Layout;
