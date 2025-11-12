import React, { useState } from "react";
import { Box, List, ListItemButton, ListItemIcon, ListItemText, Typography } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PowerIcon from "@mui/icons-material/Power";
import HistoryIcon from "@mui/icons-material/History";
import { useNavigate } from "react-router-dom";

export const Sidebar = () => {

    const [activeMenu, setActiveMenu] = useState("Dashboard");
    const navigate = useNavigate();

    const handleClick = (menu, path) => {
        setActiveMenu(menu);
        navigate(path);
    }
    return (
        <Box
            sx={{
                width: 250,
                minHeight: "100vh",
                backgroundColor: "#F7F7F7",
                color: "#000000",
                display: "flex",
                flexDirection: "column",
                padding: 2,
            }}
        >
            {/* Header */}
            <Typography variant="h6" sx={{ mb: 3 }}>
                SmartBay
            </Typography>

            {/* Menu */}
            <List>
                {[{ name: "Dashboard", icon: <DashboardIcon/>, path: "/"},
                { name: "Live Power", icon: <PowerIcon/>, path: "/live-power"},
                { name: "History", icon: <HistoryIcon/>, path: "/history" }].map((item) => (
                    <ListItemButton key={item.name}
                    selected={activeMenu === item.name}
                    onClick={() => handleClick(item.name, item.path)}
                    sx={{mb: 1,
                        "&.Mui-selected": {
                            backgroundColor: "#646cff",
                            color: "white"
                        },
                    }}>
                        <ListItemIcon sx={{color: "inherit"}}>{item.icon}</ListItemIcon>
                        <ListItemText primary = {item.name}/>
                    </ListItemButton>
                ))}
            </List>
        </Box>
    );
};
