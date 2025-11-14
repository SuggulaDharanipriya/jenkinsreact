import React, { useState } from "react";
import {
  Container,
  TextField,
  Typography,
  Button,
  Box,
  Paper,
  Grid,
  Divider,
} from "@mui/material";

const EmployeeForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    phone: "",
    designation: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(JSON.stringify(formData, null, 2));
  };

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Paper
        elevation={4}
        sx={{
          p: 4,
          borderRadius: 4,
          background: "#fafafa",
        }}
      >
        {/* Title with bar */}
        <Box
          sx={{
            mb: 3,
            pb: 2,
            borderBottom: "3px solid #1976d2",
          }}
        >
          <Typography variant="h4" fontWeight={600}>
            Employee Registration
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
            Fill the form to add a new employee to the system.
          </Typography>
        </Box>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Employee Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Email Address"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                type="email"
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Department"
                name="department"
                value={formData.department}
                onChange={handleChange}
                required
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Phone Number"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Designation"
                name="designation"
                value={formData.designation}
                onChange={handleChange}
                variant="outlined"
              />
            </Grid>
          </Grid>

          {/* Submit Button */}
          <Box textAlign="right" mt={4}>
            <Button
              variant="contained"
              size="large"
              type="submit"
              sx={{
                px: 4,
                py: 1.2,
                borderRadius: 2,
                fontSize: "1rem",
                fontWeight: 600,
              }}
            >
              Submit
            </Button>
          </Box>
        </form>
      </Paper>
    </Container>
  );
};

export default EmployeeForm;
