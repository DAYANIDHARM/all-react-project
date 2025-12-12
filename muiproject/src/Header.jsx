import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Divider,
  Box,
  Container,
  Button,
  Menu,
  MenuItem,
  InputBase,
  Avatar,
  Tooltip
} from '@mui/material';
import {
  Menu as MenuIcon,
  ShoppingBag as CartIcon,
  Person as AccountIcon,
  Search as SearchIcon,
  Close as CloseIcon,
  Favorite as WishlistIcon,
  ExpandMore as ExpandMoreIcon
} from '@mui/icons-material';

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreMenuAnchor, setMoreMenuAnchor] = useState(null);
  const [accountMenuAnchor, setAccountMenuAnchor] = useState(null);

  const categories = [
    { name: 'New Arrivals', featured: true },
    { name: 'Premium Apparel', featured: false },
    { name: 'Tailored Suits', featured: true },
    { name: 'Casual Wear', featured: false },
    { name: 'Footwear', featured: false },
    { name: 'Accessories', featured: false },
    { name: 'Collections', featured: true },
    { name: 'Clearance', sale: true }
  ];

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleMoreMenuOpen = (event) => {
    setMoreMenuAnchor(event.currentTarget);
  };

  const handleMoreMenuClose = () => {
    setMoreMenuAnchor(null);
  };

  const handleAccountMenuOpen = (event) => {
    setAccountMenuAnchor(event.currentTarget);
  };

  const handleAccountMenuClose = () => {
    setAccountMenuAnchor(null);
  };

  const drawerContent = (
    <Box sx={{ width: 280, bgcolor: 'white' }}>
      <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#2b6777' }}>
          GENTLEMAN'S CLOSET
        </Typography>
        <IconButton onClick={handleDrawerToggle} sx={{ color: '#2b6777' }}>
          <CloseIcon />
        </IconButton>
      </Box>
      <Divider sx={{ borderColor: '#c8d8e4' }} />
      <List sx={{ p: 2 }}>
        {categories.map((item) => (
          <ListItem button key={item.name} sx={{ py: 1.5 }} component={Link} to={item.name === 'New Arrivals' ? '/#new-arrivals' : '/shop'}>
            <ListItemText
              primary={item.name}
              sx={{
                fontWeight: item.featured ? 600 : 400,
                color: item.sale ? '#52ab98' : '#2b6777'
              }}
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      {/* Top announcement bar */}
      <Box sx={{
        bgcolor: '#2b6777',
        color: 'white',
        py: 0.5,
        textAlign: 'center',
        fontSize: '0.75rem'
      }}>
        COMPLIMENTARY EXPRESS SHIPPING ON ALL ORDERS • FREE RETURNS
      </Box>

      {/* Main navbar */}
      <AppBar position="sticky" sx={{ bgcolor: 'white', color: '#2b6777' }}>
        <Container maxWidth="xl">
          <Toolbar>
            {/* Left side - Mobile menu button and logo */}
            <Box sx={{ display: 'flex', alignItems: 'center', mr: 2 }}>
              <IconButton
                edge="start"
                onClick={handleDrawerToggle}
                sx={{ display: { md: 'none' }, color: '#2b6777' }}
              >
                <MenuIcon />
              </IconButton>

              <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#2b6777' }}>
                <span style={{ color: '#52ab98' }}>GENTLEMAN'S</span> CLOSET
              </Typography>
            </Box>

            {/* Center - Navigation links (desktop) */}
            <Box sx={{
              display: { xs: 'none', md: 'flex' },
              flexGrow: 1,
              justifyContent: 'center'
            }}>
              {categories.slice(0, 4).map((item) => (
                <Button
                  key={item.name}
                  component={Link}
                  to={item.name === 'New Arrivals' ? '/#new-arrivals' : '/shop'}
                  sx={{
                    color: item.sale ? '#52ab98' : '#2b6777',
                    fontWeight: item.featured ? 600 : 500,
                    mx: 0.5
                  }}
                >
                  {item.name}
                </Button>
              ))}

              <Button
                endIcon={<ExpandMoreIcon />}
                onClick={handleMoreMenuOpen}
                sx={{ mx: 0.5 }}
              >
                More
              </Button>

              <Menu
                anchorEl={moreMenuAnchor}
                open={Boolean(moreMenuAnchor)}
                onClose={handleMoreMenuClose}
              >
                {categories.slice(4).map((item) => (
                  <MenuItem key={item.name} onClick={handleMoreMenuClose} component={Link} to="/shop">
                    <ListItemText
                      primary={item.name}
                      sx={{
                        fontWeight: item.featured ? 600 : 400,
                        color: item.sale ? '#52ab98' : '#2b6777'
                      }}
                    />
                  </MenuItem>
                ))}
              </Menu>
            </Box>

            {/* Right side - Search and icons */}
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              {/* Search bar */}
              <Box sx={{
                display: 'flex',
                alignItems: 'center',
                bgcolor: 'white',
                ml: 2,
                width: '100%',
                maxWidth: '400px'
              }}>
                <IconButton sx={{ color: '#52ab98' }}>
                  <SearchIcon />
                </IconButton>
              </Box>

              {/* Wishlist and cart icons */}

              <IconButton sx={{ color: '#2b6777' }} component={Link} to="/cart">
                <Badge badgeContent={3} color="error">
                  <CartIcon />
                </Badge>
              </IconButton>

              {/* Shop icon button */}
              <Tooltip title="Shop Now">
                <IconButton
                  component={Link}
                  to="/shop"
                  sx={{
                    color: 'white',
                    backgroundColor: '#2b6777',
                    ml: 1,
                    '&:hover': {
                      backgroundColor: '#1a3e4c'
                    }
                  }}
                >
                  <ShoppingBagIcon />
                </IconButton>
              </Tooltip>

              {/* Account button */}
              <IconButton
                onClick={handleAccountMenuOpen}
                sx={{
                  color: '#2b6777',
                  ml: 1,
                  '&:hover': {
                    color: '#52ab98',
                    backgroundColor: 'rgba(242, 242, 242, 0.5)'
                  },
                  '& .MuiSvgIcon-root': {
                    fontSize: '2.8rem'
                  }
                }}
              >
                <AccountCircleIcon />
              </IconButton>
              <Menu
                anchorEl={accountMenuAnchor}
                open={Boolean(accountMenuAnchor)}
                onClose={handleAccountMenuClose}
              >
                <MenuItem onClick={handleAccountMenuClose} sx={{ py: 1.5 }}>
                  <Avatar sx={{
                    width: 32,
                    height: 32,
                    mr: 2,
                    bgcolor: '#52ab98'
                  }}>
                    JS
                  </Avatar>
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#2b6777' }}>
                      Dharm Dayani
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#52ab98' }}>
                      Premium Member
                    </Typography>
                  </Box>
                </MenuItem>
                <Divider />
                <MenuItem onClick={handleAccountMenuClose}>Dashboard</MenuItem>
                <MenuItem onClick={handleAccountMenuClose}>Orders</MenuItem>
                <MenuItem onClick={handleAccountMenuClose}>Wishlist</MenuItem>
                <MenuItem onClick={handleAccountMenuClose}>Account Settings</MenuItem>
                <Divider />
                <MenuItem onClick={handleAccountMenuClose}>
                  <Typography sx={{ color: '#52ab98' }}>Sign Out</Typography>
                </MenuItem>
              </Menu>
            </Box>
          </Toolbar>
        </Container>

        {/* Mobile drawer */}
        <Drawer
          open={mobileOpen}
          onClose={handleDrawerToggle}
          sx={{ display: { xs: 'block', md: 'none' } }}
        >
          {drawerContent}
        </Drawer>
      </AppBar>
    </>
  );
};

export default Navbar;