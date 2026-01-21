import React, { useEffect, useState, useContext } from "react";
import { Box, Typography, Container } from "@mui/material";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import DashboardIcon from "@mui/icons-material/Dashboard";

import { AvailableBay } from "../components/AvailableBay";
import { TotalEnergyConsumption } from "../components/TotalConsumption";
import { DateTimeWeatherCard } from "../components/DateTimeCard.jsx";
import { SystemStatus } from "../components/SystemStatus.jsx";
import { BayContext } from "../context/BayProvider";
import { EnergyEfficiencyCard } from "../components/EnergyEfficiencyCard.jsx";

export const Dashboard = () => {
    const { bayData, error } = useContext(BayContext);

    // ---------- Derived system metrics ----------
    const onlineBays = bayData.filter((b) => b.online).length;
    const activeBays = bayData.filter((b) => b.online && b.active).length;

    let systemStatus = "OFFLINE";
    if (onlineBays > 0) {
        systemStatus = "ONLINE";
    } else if (activeBays > 0) {
        systemStatus = "DEGRADED";
    }

    // Last update (seconds ago)
    const lastUpdateText =
        bayData.length > 0
            ? Math.floor(
                (Date.now() -
                    Math.max(
                        ...bayData
                            .filter((b) => b.online)
                            .map((b) => b.last_update * 1000)
                    )) /
                1000
            )
            : null;

    return (
        <Box
            sx={{
                background: "#000000",
                color: "#FFFFFF",
                minHeight: "100vh",
            }}
        >
            <Container maxWidth="xl" sx={{ pt: 4, pb: 6 }}>
                {/* Error Banner */}
                {error && (
                    <Box
                        sx={{
                            mb: 3,
                            px: 2,
                            py: 1.5,
                            borderRadius: 2,
                            background: "rgba(239, 68, 68, 0.1)",
                            border: "1px solid rgba(239, 68, 68, 0.3)",
                        }}
                    >
                        <Typography variant="body2" sx={{ color: "#EF4444" }}>
                            {error}
                        </Typography>
                    </Box>
                )}

                {/* Header Section */}
                <Box sx={{ mb: 4 }}>
                    {/* Breadcrumb */}
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 0.5,
                            mb: 2,
                        }}
                    >
                        <Typography
                            variant="caption"
                            sx={{
                                color: "#9CA3AF",
                                fontWeight: 500,
                                letterSpacing: 0.5,
                            }}
                        >
                            SmartBay
                        </Typography>
                        <ChevronRightIcon
                            sx={{
                                fontSize: 14,
                                color: "#4B5563",
                            }}
                        />
                        <Typography
                            variant="caption"
                            sx={{
                                color: "#E5E7EB",
                                fontWeight: 500,
                                letterSpacing: 0.5,
                            }}
                        >
                            Dashboard
                        </Typography>
                    </Box>

                    {/* Page Title */}
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                        <DashboardIcon sx={{ fontSize: 32, color: "#10B981" }} />
                        <Box>
                            <Typography
                                variant="h4"
                                sx={{
                                    fontWeight: 700,
                                    letterSpacing: -0.5,
                                }}
                            >
                                Dashboard
                            </Typography>
                            <Typography
                                variant="body2"
                                sx={{
                                    color: "#9CA3AF",
                                    mt: 0.5,
                                }}
                            >
                                Real-time bay monitoring and control
                            </Typography>
                        </Box>
                    </Box>
                </Box>

                {/* Top Cards Row */}
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            md: "repeat(2, 1fr)",
                            lg: "repeat(3, 1fr)",
                        },
                        gap: 3,
                        mb: 3,
                    }}
                >
                    <DateTimeWeatherCard />
                    <TotalEnergyConsumption bayData={bayData} />
                    <SystemStatus
                        systemStatus={systemStatus}
                        bayData={bayData}
                        activeBays={activeBays}
                        onlineBays={onlineBays}
                        lastUpdateText={lastUpdateText}
                    />
                </Box>

                {/* Bottom Cards Row */}
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            lg: "repeat(2, 1fr)",
                        },
                        gap: 3,
                    }}
                >
                    <AvailableBay bayData={bayData} />
                    <EnergyEfficiencyCard bayData={bayData} />
                </Box>
            </Container>
        </Box>
    );
};