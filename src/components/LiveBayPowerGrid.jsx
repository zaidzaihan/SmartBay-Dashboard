import { Box, Card, CardContent, Typography } from "@mui/material";

export const LiveBayPowerGrid = ({ bayData }) => {
    return (
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
            {bayData.map((bay) => {
                const { bayId, data } = bay;
                const isOnline = data.online;

                return (
                    <Card
                        key={bayId}
                        sx={{
                            width: 220,
                            borderRadius: 3,
                            backgroundColor: isOnline ? "#0A0A0A" : "#1A1A1A",
                            color: "white",
                            opacity: isOnline ? 1 : 0.5,
                        }}
                    >
                        <CardContent>
                            <Typography variant="caption" sx={{ opacity: 0.6 }}>
                                BAY {bayId}
                            </Typography>

                            <Typography variant="h5" sx={{ mt: 1 }}>
                                {data.power ?? 0} W
                            </Typography>

                            <Typography
                                variant="caption"
                                sx={{
                                    color: data.status === "ON" ? "#10B981" : "#EF4444",
                                }}
                            >
                                {data.status}
                            </Typography>
                        </CardContent>
                    </Card>
                );
            })}
        </Box>
    );
};
