import React from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Box,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import AddBusinessIcon from "@mui/icons-material/AddBusiness";

const DepartmentPage = () => {
  // sample dummy data – replace later with API
  const departments = [
    { id: 1, name: "Computer Science", head: "Dr. Ramesh", employees: 42 },
    { id: 2, name: "ECE", head: "Dr. Kavya", employees: 38 },
    { id: 3, name: "Mechanical", head: "Dr. Suresh", employees: 50 },
  ];

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      {/* Page Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography variant="h4" fontWeight={600}>
          Departments
        </Typography>

        <Button
          variant="contained"
          startIcon={<AddBusinessIcon />}
          sx={{ borderRadius: 2, px: 3 }}
        >
          Add Department
        </Button>
      </Box>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={4}>
          <Card elevation={3} sx={{ borderRadius: 3, p: 1 }}>
            <CardContent>
              <Typography variant="h6">Total Departments</Typography>
              <Typography variant="h4" fontWeight="bold" sx={{ mt: 1 }}>
                {departments.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <Card elevation={3} sx={{ borderRadius: 3, p: 1 }}>
            <CardContent>
              <Typography variant="h6">Total Employees</Typography>
              <Typography variant="h4" fontWeight="bold" sx={{ mt: 1 }}>
                {departments.reduce((acc, d) => acc + d.employees, 0)}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Table Section */}
      <Card elevation={3} sx={{ borderRadius: 3 }}>
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                <TableCell><strong>ID</strong></TableCell>
                <TableCell><strong>Name</strong></TableCell>
                <TableCell><strong>Head of Dept</strong></TableCell>
                <TableCell><strong>No. of Employees</strong></TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {departments.map((dept) => (
                <TableRow key={dept.id} hover>
                  <TableCell>{dept.id}</TableCell>
                  <TableCell>{dept.name}</TableCell>
                  <TableCell>{dept.head}</TableCell>
                  <TableCell>{dept.employees}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Container>
  );
};

export default DepartmentPage;
