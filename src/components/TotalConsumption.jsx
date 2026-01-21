import { Box, Typography, Card, CardContent } from "@mui/material";
import BoltIcon from "@mui/icons-material/Bolt";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import { useMemo } from "react";

export const TotalEnergyConsumption = ({ bayData }) => {
    // TOTAL bays count (denominator)
    const totalBays = bayData.length;

    // ACTIVE bays (online AND active)
    const activeBays = bayData.filter(bay => bay.online && bay.active);

    // Total instantaneous power from active bays (Watts)
    const totalPower = activeBays.reduce((sum, bay) => sum + (bay.power || 0), 0);

    // Average power per active bay
    const avgPower = activeBays.length > 0 ? (totalPower / activeBays.length).toFixed(1) : 0;

    // Sum accumulated energy from all bays (kWh)
    const totalEnergy = useMemo(() => {
        return bayData.reduce((sum, bay) => sum + (bay.accumulatedEnergyUsed ?? 0), 0).toFixed(4);
    }, [bayData]);

    // Estimated cost (assuming RM 0.50 per kWh)
    const estimatedCost = (totalEnergy * 0.5).toFixed(2);

    return (
        <Card
            sx={{
                flex: 1,
                minWidth: 300,
                maxWidth: 480,
                margin: 1,
                borderRadius: 3,
                backgroundColor: "#000000",
                color: "white",
                boxShadow: "0 4px 12px rgba(165,165,165,0.08)",
                transition: "all 0.3s ease",
                "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 12px 24px rgba(173, 175, 76, 0.4)",
                },
            }}
        >
            <CardContent>
                {/* ONLINE / AVG */}
                <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
                    <Box>
                        <Box sx={{ display: "flex", gap: 0.5 }}>
                            <LocalFireDepartmentIcon sx={{ fontSize: 16, color: "#10B981" }} />
                            <Typography variant="caption" sx={{ opacity: 0.5 }}>
                                ACTIVE BAYS
                            </Typography>
                        </Box>
                        <Typography variant="h6">
                            {activeBays.length}/{totalBays}
                        </Typography>
                    </Box>

                    <Box>
                        <Box sx={{ display: "flex", gap: 0.5 }}>
                            <BoltIcon sx={{ fontSize: 16, color: "#FBBF24" }} />
                            <Typography variant="caption" sx={{ opacity: 0.5 }}>
                                AVG / BAY
                            </Typography>
                        </Box>
                        <Typography variant="h6">{avgPower} W</Typography>
                    </Box>
                </Box>

                {/* REAL-TIME POWER */}
                <Box sx={{ my: 2 }}>
                    <Typography variant="h2" fontWeight="bold">
                        {totalPower}
                        <span style={{ fontSize: "2rem", opacity: 0.7 }}> W</span>
                    </Typography>
                    <Typography variant="body2">Real-time Power</Typography>
                </Box>

                {/* ACCUMULATED ENERGY */}
                <Box sx={{ my: 1 }}>
                    <Typography variant="h5" fontWeight="bold" sx={{ color: "#10B981" }}>
                        {totalEnergy} kWh
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.7 }}>
                        Energy Consumed
                    </Typography>
                </Box>

                {/* ESTIMATED COST */}
                <Box
                    sx={{
                        p: 2,
                        borderRadius: 2,
                        backgroundColor: "#0A0A0A",
                        display: "flex",
                        justifyContent: "space-between",
                        mt: 2,
                    }}
                >
                    <Box>
                        <Typography variant="caption" sx={{ opacity: 0.5 }}>
                            Estimated Cost
                        </Typography>
                        <Typography variant="h5" sx={{ color: "#FBBF24" }}>
                            RM {estimatedCost}
                        </Typography>
                    </Box>
                    <TrendingUpIcon sx={{ fontSize: 32, color: "#FBBF24" }} />
                </Box>
            </CardContent>
        </Card>
    );
};
