import React from "react";
import { Grid, Box, Typography } from "@mui/material";
import { BayStatusCard } from "../components/BayStatusCard";
import { TotalEnergyConsumption } from "../components/TotalConsumption";
import LightbulbIcon from '@mui/icons-material/Lightbulb';

export const Dashboard = () => {
    const bayData = [
        { bayId: 1, data: { status: "ON", power: 245 } },
        { bayId: 2, data: { status: "ON", power: 20 } },
        { bayId: 3, data: { status: "ON", power: 189 } },
        { bayId: 4, data: { status: "OFF", power: 0 } },
    ];


    return (
        <Box sx={{ p: 4, background: "#F7F7F7", color: "#000000", borderRadius: 3 }}>
            <Box sx={{ px:2 }}>
                <Typography variant="h2" sx={{ fontWeight: "regular" }}>Dashboard</Typography>
                <Typography variant="caption" sx={{ opacity: 0.6, textTransform: "uppercase", letterSpacing: "0.5px" }}>Monitor available bays and power consumption.</Typography>
            </Box>
            <TotalEnergyConsumption bayData={bayData} />
            <Box
                sx={{
                    pt: 2,
                    pb: 4,
                    px: 2,
                    marginTop: 2,
                    borderRadius: 3
                }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                    <LightbulbIcon />
                    <Typography variant="h5" sx={{ fontWeight: "bold" }}>Bay Status</Typography>
                </Box>
                <Grid
                    container
                    spacing={3}
                >
                    {bayData.map((bay) => (
                        <Grid
                            key={bay.bayId}
                            size={{ xs: 12, sm: 6, md: 5, lg: 3 }}
                        >
                            <BayStatusCard bayId={bay.bayId} data={bay.data} />
                        </Grid>
                    ))}
                </Grid>
            </Box>
        </Box>
    );
};
