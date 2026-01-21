import React, { useContext, useEffect } from "react";
import { Box, Typography } from "@mui/material";
import { BayContext } from "../context/BayProvider";
import { RealtimePowerChart } from "../components/RealtimePowerChart";
import { BayStatusCard } from "../components/BayStatusCard";
import { connectBaysWebSocket, controlBay } from "../api";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

export const LivePower = () => {
    const { bayData, error } = useContext(BayContext);

    useEffect(() => {
        connectBaysWebSocket();
    }, []);

    const handleControl = (bayId, command, value = null) => {
        console.log("[CONTROL]", bayId, command, value);
        controlBay(bayId, command, value);
    };

    return (
        <Box
            sx={{
                px: { xs: 2, md: 8 },
                pt: 4,
                background: "#000",
                color: "#fff",
                minHeight: "100vh",
            }}
        >
            {error && (
                <Typography color="error" mb={2}>
                    {error}
                </Typography>
            )}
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
                    Live Power
                </Typography>
            </Box>

            {/* ===== MAIN STACK ===== */}
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: 4,
                }}
            >
                {/* ===== GRAPH ===== */}
                <Box
                    sx={{
                        width: "100%",
                        minHeight: 360,
                        borderRadius: 3,
                    }}
                >
                    <RealtimePowerChart bayData={bayData} />
                </Box>

                {/* ===== BAY STATUS ===== */}
                <Box
                    sx={{
                        width: "100%",
                        mx: "auto", // center it
                    }}
                >
                    <BayStatusCard
                        bayData={bayData}
                        onControl={handleControl}
                    />
                </Box>
            </Box>
        </Box >
    );
};
