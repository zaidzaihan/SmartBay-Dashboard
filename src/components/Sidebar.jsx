import React, { useState, useEffect } from "react";
import {
    Box,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Typography,
    Divider,
    Chip,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PowerIcon from "@mui/icons-material/Power";
import HistoryIcon from "@mui/icons-material/History";
import BoltIcon from "@mui/icons-material/Bolt";
import { useNavigate, useLocation } from "react-router-dom";

export const Sidebar = ({ width }) => {
    const navigate = useNavigate();
    const location = useLocation();

    const menuItems = [
        { name: "Dashboard", icon: <DashboardIcon />, path: "/" },
        { name: "Live Power", icon: <PowerIcon />, path: "/live-power" },
        { name: "History", icon: <HistoryIcon />, path: "/history" },
    ];

    const handleClick = (path) => {
        navigate(path);
    };

    return (
        <Box
            sx={{
                width,
                minHeight: "100vh",
                backgroundColor: "#0A0A0A",
                color: "#FFFFFF",
                display: "flex",
                flexDirection: "column",
                position: "fixed",
                borderRight: "1px solid #1F2937",
            }}
        >
            {/* Header */}
            <Box
                sx={{
                    p: 3,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 1,
                }}
            >
                <Box
                    sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 2,
                        background: "linear-gradient(135deg, #10B981 0%, #059669 100%)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mb: 1,
                    }}
                >
                    <BoltIcon sx={{ fontSize: 28, color: "white" }} />
                </Box>
                <Typography
                    variant="h6"
                    sx={{
                        fontSize: 20,
                        fontWeight: 700,
                        letterSpacing: -0.5,
                    }}
                >
                    SmartBay
                </Typography>
                <Typography
                    variant="caption"
                    sx={{
                        color: "#6B7280",
                        fontSize: "0.7rem",
                        letterSpacing: 0.5,
                    }}
                >
                    CONTROL SYSTEM
                </Typography>
            </Box>

            <Divider sx={{ borderColor: "#1F2937", mx: 2 }} />

            {/* Menu */}
            <Box sx={{ flex: 1, px: 2, py: 3 }}>
                <Typography
                    variant="caption"
                    sx={{
                        color: "#6B7280",
                        fontSize: "0.65rem",
                        fontWeight: 600,
                        letterSpacing: 1,
                        px: 2,
                        mb: 1,
                        display: "block",
                    }}
                >
                    NAVIGATION
                </Typography>
                <List sx={{ p: 0 }}>
                    {menuItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <ListItemButton
                                key={item.name}
                                onClick={() => handleClick(item.path)}
                                sx={{
                                    mb: 0.5,
                                    borderRadius: 2,
                                    transition: "all 0.2s",
                                    position: "relative",
                                    overflow: "hidden",
                                    "&::before": {
                                        content: '""',
                                        position: "absolute",
                                        left: 0,
                                        top: 0,
                                        bottom: 0,
                                        width: 3,
                                        background: "#10B981",
                                        opacity: isActive ? 1 : 0,
                                        transition: "opacity 0.2s",
                                    },
                                    backgroundColor: isActive
                                        ? "rgba(16, 185, 129, 0.1)"
                                        : "transparent",
                                    color: isActive ? "#10B981" : "#9CA3AF",
                                    "&:hover": {
                                        backgroundColor: isActive
                                            ? "rgba(16, 185, 129, 0.15)"
                                            : "rgba(107, 114, 128, 0.1)",
                                        color: isActive ? "#10B981" : "#E5E7EB",
                                    },
                                }}
                            >
                                <ListItemIcon
                                    sx={{
                                        color: "inherit",
                                        minWidth: 40,
                                    }}
                                >
                                    {item.icon}
                                </ListItemIcon>
                                <ListItemText
                                    primary={item.name}
                                    primaryTypographyProps={{
                                        fontSize: "0.875rem",
                                        fontWeight: isActive ? 600 : 500,
                                    }}
                                />
                            </ListItemButton>
                        );
                    })}
                </List>
            </Box>

            {/* Footer Status */}
            <Box
                sx={{
                    px: 3,
                    py: 2,
                    borderTop: "1px solid #1F2937",
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 1,
                    }}
                >
                    <Box
                        sx={{
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            background: "#10B981",
                            animation: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
                            "@keyframes pulse": {
                                "0%, 100%": {
                                    opacity: 1,
                                },
                                "50%": {
                                    opacity: 0.5,
                                },
                            },
                        }}
                    />
                    <Typography
                        variant="caption"
                        sx={{
                            color: "#10B981",
                            fontSize: "0.75rem",
                            fontWeight: 600,
                        }}
                    >
                        System Online
                    </Typography>
                </Box>
                <Typography
                    variant="caption"
                    sx={{
                        color: "#6B7280",
                        fontSize: "0.65rem",
                        display: "block",
                    }}
                >
                    v1.0.0 • MQTT Connected
                </Typography>
            </Box>
        </Box>
    );
};