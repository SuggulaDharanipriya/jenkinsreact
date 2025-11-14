import React, { useState } from "react";
import {
  Container,
  Paper,
  TextField,
  Typography,
  Button,
  Box,
  Avatar,
} from "@mui/material";
import LockIcon from "@mui/icons-material/Lock";

const Login = () => {
  const [loginData, setLoginData] = useState({ username: "", password: "" });

  const handleChange = (e) =>
    setLoginData({ ...loginData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Login successful for ${loginData.username}`);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1976d2, #42a5f5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 2,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          width: "100%",
          maxWidth: 420,
          p: 4,
          borderRadius: 4,
          backdropFilter: "blur(4px)",
        }}
      >
        {/* Icon + Title */}
        <Box textAlign="center" mb={3}>
          <Avatar
            sx={{
              bgcolor: "primary.main",
              width: 60,
              height: 60,
              margin: "0 auto",
            }}
          >
            <LockIcon sx={{ fontSize: 32 }} />
          </Avatar>

          <Typography variant="h4" fontWeight={600} sx={{ mt: 2 }}>
            Welcome Back
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Login to continue to ERP System
          </Typography>
        </Box>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Username"
            name="username"
            value={loginData.username}
            onChange={handleChange}
            margin="normal"
            required
            variant="outlined"
          />

          <TextField
            fullWidth
            label="Password"
            name="password"
            type="password"
            value={loginData.password}
            onChange={handleChange}
            margin="normal"
            required
            variant="outlined"
          />

          <Button
            variant="contained"
            type="submit"
            fullWidth
            size="large"
            sx={{
              mt: 3,
              py: 1.2,
              borderRadius: 2,
              fontSize: "1rem",
              fontWeight: 600,
            }}
          >
            Login
          </Button>
        </form>
      </Paper>
    </Box>
  );
};

export default Login;
