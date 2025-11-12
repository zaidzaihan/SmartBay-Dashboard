import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Box } from "@mui/material";

export const EnergyChart = ({ data, bayId }) => {
  return (
    <Box sx={{ width: "100%", height: 300, mb: 3 }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="timestamp" />
          <YAxis unit="W" />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="power"
            name={`Bay ${bayId} Power Usage`}
            stroke="#8884d8"
            activeDot={{ r: 8 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </Box>
  );
};