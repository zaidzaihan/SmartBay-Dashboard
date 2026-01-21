import { Card, CardContent, Box, Typography } from "@mui/material";
import CircleIcon from "@mui/icons-material/Circle";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WifiIcon from "@mui/icons-material/Wifi";
import UpdateIcon from "@mui/icons-material/Update";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import NightsStayIcon from "@mui/icons-material/NightsStay";

export const SystemStatus = ({
    systemStatus,
    bayData,
    activeBays,
    onlineBays,
    lastUpdateText,
}) => {
    // ---------- HEALTH ----------
    let healthStatus = "Idle";
    let healthColor = "#6B7280";

    if (onlineBays === 0) {
        healthStatus = "Offline";
        healthColor = "#EF4444";
    } else if (activeBays === onlineBays) {
        healthStatus = "Optimal";
        healthColor = "#4CAF50";
    } else if (activeBays > 0) {
        healthStatus = "Good";
        healthColor = "#F59E0B";
    }

    // ---------- CONNECTION ----------
    let connectionText = "Offline";
    let connectionColor = "#EF4444";

    if (onlineBays === bayData.length && onlineBays > 0) {
        connectionText = "Stable";
        connectionColor = "#4CAF50";
    } else if (onlineBays > 0) {
        connectionText = "Partial";
        connectionColor = "#F59E0B";
    }

    // ---------- CURRENT MODE (from first ONLINE bay) ----------
    const onlineBay = bayData.find((b) => b.online);
    const currentMode = onlineBay ? onlineBay.mode : "—";
    const isDark = onlineBay ? onlineBay.dark : false;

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
                    boxShadow: "0 12px 24px rgba(76, 175, 80, 0.4)",
                },
            }}
        >
            <CardContent>
                {/* ---------- SYSTEM STATUS ---------- */}
                <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
                        <CircleIcon
                            sx={{
                                fontSize: 10,
                                color:
                                    systemStatus === "ONLINE"
                                        ? "#4CAF50"
                                        : systemStatus === "DEGRADED"
                                            ? "#F59E0B"
                                            : "#EF4444",
                                animation:
                                    systemStatus === "ONLINE"
                                        ? "pulse 2s ease-in-out infinite"
                                        : "none",
                                "@keyframes pulse": {
                                    "0%, 100%": { opacity: 1 },
                                    "50%": { opacity: 0.5 },
                                },
                            }}
                        />
                        <Typography
                            variant="caption"
                            sx={{
                                opacity: 0.5,
                                textTransform: "uppercase",
                                fontSize: "0.6rem",
                                letterSpacing: "0.5px",
                            }}
                        >
                            System Status
                        </Typography>
                    </Box>
                    <Typography variant="h4" sx={{ fontWeight: "bold" }}>
                        {systemStatus}
                    </Typography>
                </Box>

                {/* ---------- HEALTH ---------- */}
                <Box
                    sx={{
                        mb: 2,
                        p: 2,
                        borderRadius: 2,
                        backgroundColor: "#0A0A0A",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                    }}
                >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                        <CheckCircleIcon sx={{ fontSize: 36, color: healthColor }} />
                        <Box>
                            <Typography
                                variant="caption"
                                sx={{ opacity: 0.5, fontSize: "0.65rem" }}
                            >
                                Health
                            </Typography>
                            <Typography
                                variant="h5"
                                sx={{ fontWeight: "bold", lineHeight: 1 }}
                            >
                                {healthStatus}
                            </Typography>
                        </Box>
                    </Box>
                    <Typography variant="h6" sx={{ opacity: 0.7, fontWeight: "600" }}>
                        {activeBays}/{onlineBays}
                    </Typography>
                </Box>

                {/* ---------- STATS ---------- */}
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 2,
                        mb: 2,
                    }}
                >
                    <Box>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 0.5 }}>
                            <WifiIcon sx={{ fontSize: 16, color: connectionColor }} />
                            <Typography
                                variant="caption"
                                sx={{ opacity: 0.5, fontSize: "0.6rem" }}
                            >
                                CONNECTION
                            </Typography>
                        </Box>
                        <Typography
                            variant="body1"
                            sx={{ fontWeight: "600", color: connectionColor }}
                        >
                            {connectionText}
                        </Typography>
                    </Box>

                    <Box>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 0.5 }}>
                            <UpdateIcon sx={{ fontSize: 16, opacity: 0.5 }} />
                            <Typography
                                variant="caption"
                                sx={{ opacity: 0.5, fontSize: "0.6rem" }}
                            >
                                LAST UPDATE
                            </Typography>
                        </Box>
                        <Typography variant="body1" sx={{ fontWeight: "600" }}>
                            {lastUpdateText !== null ? `${lastUpdateText}s ago` : "—"}
                        </Typography>
                    </Box>
                </Box>

                {/* ---------- MODE & UPTIME ---------- */}
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 2,
                    }}
                >
                    <Box>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 0.5 }}>
                            {currentMode === "DAY" || !isDark ? (
                                <WbSunnyIcon sx={{ fontSize: 16, color: "#FBBF24" }} />
                            ) : (
                                <NightsStayIcon sx={{ fontSize: 16, color: "#60A5FA" }} />
                            )}
                            <Typography
                                variant="caption"
                                sx={{ opacity: 0.5, fontSize: "0.6rem" }}
                            >
                                MODE
                            </Typography>
                        </Box>
                        <Typography variant="body1" sx={{ fontWeight: "600" }}>
                            {currentMode}
                        </Typography>
                    </Box>

                    <Box>
                        <Typography
                            variant="caption"
                            sx={{
                                opacity: 0.5,
                                fontSize: "0.6rem",
                                mb: 0.5,
                                display: "block",
                            }}
                        >
                            UPTIME
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{ fontWeight: "600", color: "#4CAF50" }}
                        >
                            —
                        </Typography>
                    </Box>
                </Box>
            </CardContent>
        </Card>
    );
};
