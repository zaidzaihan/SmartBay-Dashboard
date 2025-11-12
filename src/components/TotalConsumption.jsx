import { Box, Typography, Card, CardContent } from "@mui/material";
import BoltIcon from "@mui/icons-material/Bolt";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

export const TotalEnergyConsumption = ({ bayData }) => {
    // Calculate total power consumption
    const totalPower = bayData.reduce((sum, bay) => sum + bay.data.power, 0);
    
    // Calculate number of active bays
    const activeBays = bayData.filter(bay => bay.data.status === "ON").length;
    
    // Calculate average power per active bay
    const avgPower = activeBays > 0 ? (totalPower / activeBays).toFixed(1) : 0;

    return (
        <Card sx={{
            minWidth: 300,
            maxWidth: 480,
            margin: 1,
            borderRadius: 3,
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            transition: "all 0.3s ease",
            backgroundColor: "#3B82F6",
            color: "white",
            "&:hover": {
                transform: "translateY(-4px)",
                boxShadow: "0 12px 24px rgba(36, 129, 251, 0.4)"
            }
        }}>
            <CardContent>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                    <BoltIcon sx={{ fontSize: 32 }} />
                    <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                        Total Energy Consumption
                    </Typography>
                </Box>

                {/* Main Power Display */}
                <Box sx={{ 
                    mb: 3,
                    padding: 2,
                    backgroundColor: "rgba(255, 255, 255, 0.2)",
                    borderRadius: 2,
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255,255,255,0.3)"
                }}>
                    <Typography variant="h2" sx={{ fontWeight: "bold", lineHeight: 1 }}>
                        {totalPower}
                        <Typography component="span" variant="h5" sx={{ ml: 1, opacity: 0.9 }}>
                            W
                        </Typography>
                    </Typography>
                    <Typography variant="caption" sx={{ opacity: 0.9, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                        Current Total
                    </Typography>
                </Box>

                {/* Stats Grid */}
                <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
                    {/* Active Bays */}
                    <Box sx={{ 
                        padding: 1.5,
                        backgroundColor: "rgba(255, 255, 255, 0.15)",
                        borderRadius: 2,
                        border: "1px solid rgba(255,255,255,0.2)"
                    }}>
                        <Typography variant="caption" sx={{ opacity: 0.9, textTransform: "uppercase", fontSize: "0.65rem", letterSpacing: "0.5px" }}>
                            Active Bays
                        </Typography>
                        <Typography variant="h5" sx={{ fontWeight: "bold", mt: 0.5 }}>
                            {activeBays} / {bayData.length}
                        </Typography>
                    </Box>

                    {/* Average Power */}
                    <Box sx={{ 
                        padding: 1.5,
                        backgroundColor: "rgba(255, 255, 255, 0.15)",
                        borderRadius: 2,
                        border: "1px solid rgba(255,255,255,0.2)"
                    }}>
                        <Typography variant="caption" sx={{ opacity: 0.9, textTransform: "uppercase", fontSize: "0.65rem", letterSpacing: "0.5px" }}>
                            Avg per Bay
                        </Typography>
                        <Typography variant="h5" sx={{ fontWeight: "bold", mt: 0.5 }}>
                            {avgPower} W
                        </Typography>
                    </Box>
                </Box>

                {/* Energy Cost Estimate (optional) */}
                <Box sx={{ 
                    mt: 2,
                    padding: 1.5,
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    borderRadius: 2,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                }}>
                    <Box>
                        <Typography variant="caption" sx={{ opacity: 0.9, fontSize: "0.65rem" }}>
                            Estimated Cost/Hour
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: "600" }}>
                            RM {((totalPower / 1000) * 0.50).toFixed(2)}
                        </Typography>
                    </Box>
                    <TrendingUpIcon sx={{ opacity: 0.7 }} />
                </Box>
            </CardContent>
        </Card>
    );
};