import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Menu,
  MenuItem,
  IconButton,
  InputBase,
  alpha,
} from "@mui/material";
import { Link } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";

const Navbar = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const openMenu = (event) => setAnchorEl(event.currentTarget);
  const closeMenu = () => setAnchorEl(null);

  return (
    <AppBar
      position="sticky"
      elevation={4}
      sx={{
        backdropFilter: "blur(10px)",
        background: "rgba(255,255,255,0.75)",
        color: "#333",
        borderBottom: "1px solid rgba(0,0,0,0.1)",
      }}
    >
      <Toolbar sx={{ display: "flex", alignItems: "center" }}>

        {/* Mobile Menu */}
        <IconButton
          edge="start"
          color="inherit"
          onClick={openMenu}
          sx={{ display: { xs: "block", md: "none" }, mr: 1 }}
        >
          <MenuIcon />
        </IconButton>

        {/* Menu Items for mobile */}
        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={closeMenu}>
          <MenuItem component={Link} to="/" onClick={closeMenu}>
            Dashboard
          </MenuItem>
          <MenuItem component={Link} to="/employee-form" onClick={closeMenu}>
            Add Employee
          </MenuItem>
          <MenuItem component={Link} to="/departments" onClick={closeMenu}>
            Departments
          </MenuItem>
          <MenuItem component={Link} to="/login" onClick={closeMenu}>
            Login
          </MenuItem>
        </Menu>

        {/* Title */}
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
          ERP System
        </Typography>

        {/* Desktop Menu Buttons */}
        <Box sx={{ display: { xs: "none", md: "flex" }, gap: 2 }}>
          <Button color="inherit" component={Link} to="/">
            Dashboard
          </Button>
          <Button color="inherit" component={Link} to="/employee-form">
            Add Employee
          </Button>
          <Button color="inherit" component={Link} to="/departments">
            Departments
          </Button>
          <Button color="inherit" component={Link} to="/login">
            Login
          </Button>
        </Box>

        {/* Search Bar */}
        <Box
          sx={{
            ml: 2,
            display: "flex",
            alignItems: "center",
            backgroundColor: alpha("#000", 0.08),
            "&:hover": { backgroundColor: alpha("#000", 0.15) },
            borderRadius: 2,
            px: 1,
            width: { xs: "120px", sm: "160px", md: "220px" },
            transition: "0.3s",
          }}
        >
          <SearchIcon sx={{ fontSize: 20 }} />
          <InputBase
            placeholder="Search…"
            sx={{ ml: 1, width: "100%" }}
          />
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
