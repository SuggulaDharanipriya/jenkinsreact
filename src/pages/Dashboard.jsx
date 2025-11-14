import React from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Box,
} from "@mui/material";
import BusinessIcon from "@mui/icons-material/Business";
import PeopleIcon from "@mui/icons-material/People";
import AnalyticsIcon from "@mui/icons-material/Analytics";

const Dashboard = () => {
  const cardStyle = {
    height: "100%",
    display: "flex",
    flexDirection: "column",
    borderRadius: 4,
    background: "rgba(255,255,255,0.85)",
    backdropFilter: "blur(8px)",
    boxShadow: "0px 6px 20px rgba(0,0,0,0.12)",
    transition: "0.3s ease",
    cursor: "pointer",
    "&:hover": {
      transform: "translateY(-6px)",
      boxShadow: "0px 12px 30px rgba(0,0,0,0.18)",
    },
  };

  const iconBox = {
    height: 160,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "16px 16px 0 0",
  };

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom fontWeight={700}>
        ERP Dashboard
      </Typography>

      <Grid container spacing={4}>
        {/* Employees */}
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={cardStyle}>
            <Box sx={{ ...iconBox, background: "linear-gradient(135deg, #bbdefb, #90caf9)" }}>
              <PeopleIcon sx={{ fontSize: 60, color: "#0d47a1" }} />
            </Box>
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography variant="h6" fontWeight={600}>Employees</Typography>
              <Typography variant="body2" color="text.secondary">
                Manage employee records
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Departments */}
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={cardStyle}>
            <Box sx={{ ...iconBox, background: "linear-gradient(135deg, #f3e5f5, #ce93d8)" }}>
              <BusinessIcon sx={{ fontSize: 60, color: "#6a1b9a" }} />
            </Box>
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography variant="h6" fontWeight={600}>Departments</Typography>
              <Typography variant="body2" color="text.secondary">
                View and manage departments
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Analytics */}
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={cardStyle}>
            <Box sx={{ ...iconBox, background: "linear-gradient(135deg, #e0f2f1, #80cbc4)" }}>
              <AnalyticsIcon sx={{ fontSize: 60, color: "#00695c" }} />
            </Box>
            <CardContent sx={{ flexGrow: 1 }}>
              <Typography variant="h6" fontWeight={600}>ERP Analytics</Typography>
              <Typography variant="body2" color="text.secondary">
                Visualize performance metrics
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Dashboard;
