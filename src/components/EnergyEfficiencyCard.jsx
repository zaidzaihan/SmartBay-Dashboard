import React from "react";
import { Card, CardContent, Typography, LinearProgress, Box } from "@mui/material";
import SpeedIcon from "@mui/icons-material/Speed";

export const EnergyEfficiencyCard = ({ bayData }) => {
  // compute total usage and efficiency
  const activeBays = bayData.filter(b => b.data.status === "ON");
  const totalPower = activeBays.reduce((sum, b) => sum + b.data.power, 0);
  const idealPower = bayData.length * 250; // ideal full usage
  const efficiency = Math.min((totalPower / idealPower) * 100, 100);

  // color theme based on score
  const getColor = (score) => {
    if (score >= 80) return "#4caf50"; 
    if (score >= 50) return "#ffb300"; 
    return "#f44336"; // red
  };

  return (
    <Card
      sx={{
        backgroundColor: "#1e1e1e",
        color: "white",
        borderRadius: 3,
        boxShadow: 3,
        p: 2,
        width: "100%",
        maxWidth: 400,
      }}
    >
      <CardContent>
        <Box display="flex" alignItems="center" gap={1} mb={1}>
          <SpeedIcon sx={{ color: getColor(efficiency) }} />
          <Typography variant="h6" fontWeight="bold">
            Energy Efficiency
          </Typography>
        </Box>

        <Typography variant="h3" fontWeight="bold" color={getColor(efficiency)}>
          {efficiency.toFixed(1)}%
        </Typography>

        <LinearProgress
          variant="determinate"
          value={efficiency}
          sx={{
            height: 10,
            borderRadius: 5,
            backgroundColor: "#333",
            "& .MuiLinearProgress-bar": {
              backgroundColor: getColor(efficiency),
            },
            mt: 2,
            mb: 1,
          }}
        />

        <Typography variant="body2" color="gray">
          Active Bays: {activeBays.length}/{bayData.length}
        </Typography>
        <Typography variant="body2" color="gray">
          Total Power: {totalPower} W
        </Typography>
      </CardContent>
    </Card>
  );
};
