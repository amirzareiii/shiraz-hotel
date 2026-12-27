import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import { Link } from 'react-router-dom';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

const pages = [
  { id: 'Home', name: 'Home', link: `/` },
  { id: 'About', name: 'About', link: `/about` },
  { id: 'Contact', name: 'Contact', link: `/contact` },
  { id: 'Rooms', name: 'Rooms', link: `/rooms` },
  // {
  //   id: 'reservationDetails',
  //   name: 'reservationDetails',
  //   link: `/reservation-details`,
  // },
];

const settings = [
  { id: 'login', name: 'Log In', link: `/Login` },
  { id: 'createAccount', name: 'Create Account', link: `/createAccount` },
];

const Header = () => {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);

  const handleOpenNavMenu = event => setAnchorElNav(event.currentTarget);
  const handleOpenUserMenu = event => setAnchorElUser(event.currentTarget);
  const handleCloseUserMenu = () => setAnchorElUser(null);
  const handleCloseNavMenu = () => setAnchorElNav(null);

  return (
    <AppBar
      position="fixed"
      sx={{
        background: 'linear-gradient(to right, #fa8453, #4f7cb8 )',
        boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.3)',
        borderRadius: '0 0 5px 5px',
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <Box sx={{ display: 'flex' }}>
            <Link
              to="/"
              style={{
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <Typography
                variant="h6"
                noWrap
                sx={{
                  display: { xs: 'none', md: 'flex' },
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 700,
                  letterSpacing: '.2rem',
                  color: '#fff',
                  '&:hover': {
                    color: '#4f7cb8',
                  },
                }}
              >
                Hotel <span style={{ color: '#4f7cb8' }}>Shiraz</span>
              </Typography>
            </Link>
          </Box>
          <Box
            sx={{
              flexGrow: 1,
              display: { xs: 'flex', md: 'none' },
            }}
          >
            <IconButton onClick={handleOpenNavMenu} color="inherit">
              <MenuIcon />
            </IconButton>
            <Menu
              anchorEl={anchorElNav}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{ display: { xs: 'block', md: 'none' } }}
            >
              {pages.map(page => (
                <MenuItem key={page.id} onClick={handleCloseNavMenu}>
                  <Button textAlign="center" href={page.link}>
                    {page.name}
                  </Button>
                </MenuItem>
              ))}
            </Menu>
          </Box>
          <Box
            sx={{
              flexGrow: 1,
              display: { xs: 'none', md: 'flex' },
              justifyContent: 'center',
              mr: '10rem',
            }}
          >
            {pages.map(page => (
              <Button
                key={page.id}
                href={page.link}
                sx={{
                  my: 2.5,
                  color: '#fff', // رنگ روشن‌تر برای خوانایی بهتر
                  display: 'block',
                  fontWeight: 'bold',
                  fontFamily: 'sans-serif',
                  fontSize: '.92rem',
                  marginLeft: '2rem',
                  '&:hover': { color: '#fa8453', transition: '0.5s' },
                }}
              >
                {page.name}
              </Button>
            ))}
          </Box>
          <Box sx={{ flexGrow: 0 }}>
            <Tooltip title="Open settings">
              <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                <AccountCircleIcon sx={{ color: '#fff', fontSize: '35px' }} />
              </IconButton>
            </Tooltip>
            <Menu
              sx={{ mt: '8px' }}
              anchorEl={anchorElUser}
              open={Boolean(anchorElUser)}
              onClose={handleCloseUserMenu}
              MenuListProps={{
                sx: {
                  paddingY: '0',
                },
              }}
            >
              {settings.map(setting => (
                <MenuItem
                  key={setting.id}
                  sx={{
                    background: 'linear-gradient(to right, #fa8453, #ff5733)',

                    gap: '10px',
                    '&:hover': {
                      background: 'linear-gradient(to right, #fa8453, #4f7cb8)',
                    },
                  }}
                  onClick={handleCloseUserMenu}
                >
                  <Button
                    textAlign="center"
                    href={setting.link}
                    sx={{
                      color: '#fff',

                      '&:hover': {
                        color: '#fff',
                      },
                    }}
                  >
                    {setting.name}
                  </Button>
                </MenuItem>
              ))}
            </Menu>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;
