import React, { useEffect, useState, useRef } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, Typography } from "@mui/material";

export const RealtimePowerChart = ({ bayData }) => {
  const [history, setHistory] = useState([]);
  const lastValidPower = useRef(0);

  useEffect(() => {
    const now = new Date();

    // Calculate total power only from ACTIVE and ONLINE bays
    const activeBays = bayData.filter((b) => b.online && b.active);
    const totalPower = activeBays.reduce((sum, b) => sum + (b.power || 0), 0);

    // If no active bays, set power to 0 and reset lastValidPower
    if (activeBays.length === 0) {
      lastValidPower.current = 0;
      setHistory((prev) => [
        ...prev.slice(-59),
        {
          time: now.toLocaleTimeString(),
          power: 0,
        },
      ]);
      return;
    }

    // Only update if we have a valid power reading (not 0 or same as last)
    // This prevents adding 0 values during MQTT gaps
    if (totalPower > 0 || totalPower !== lastValidPower.current) {
      lastValidPower.current = totalPower;

      setHistory((prev) => [
        ...prev.slice(-59),
        {
          time: now.toLocaleTimeString(),
          power: totalPower,
        },
      ]);
    }
    // If totalPower is 0 and same as last, we skip adding a point
    // This prevents the line from dropping to 0 during MQTT silence
  }, [bayData]);

  return (
    <Card
      sx={{
        backgroundColor: "#000",
        color: "white",
        borderRadius: 3,
        boxShadow: "0 4px 12px rgba(165,165,165,0.08)",
      }}
    >
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Realtime Power Consumption
        </Typography>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={history}>
            <CartesianGrid strokeDasharray="3 3" stroke="#222" />
            <XAxis dataKey="time" stroke="#888" />
            <YAxis stroke="#888" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#111",
                border: "none",
                color: "#fff",
              }}
            />
            <Line
              type="monotone"
              dataKey="power"
              stroke="#FBBF24"
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
              connectNulls={true}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};