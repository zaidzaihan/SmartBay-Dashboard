import { useContext, useEffect, useState } from "react";
import { Box, Typography, Card, CardContent } from "@mui/material";
import { BayContext } from "../context/BayProvider"; // adjust path
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import CloudIcon from "@mui/icons-material/Cloud";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import ThermostatIcon from "@mui/icons-material/Thermostat";
import OpacityIcon from "@mui/icons-material/Opacity";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";

export const DateTimeWeatherCard = () => {
    const { weather, weatherLoading } = useContext(BayContext);
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (date) => date.toLocaleTimeString("en-US", { hour12: false });

    const getWeatherIcon = (code) => {
        if (!code) return <WbSunnyIcon sx={{ fontSize: 48, color: "#FBBF24" }} />;
        if (code === 0) return <WbSunnyIcon sx={{ fontSize: 48, color: "#FBBF24" }} />;
        if (code === 1) return <CloudIcon sx={{ fontSize: 48, color: "#9CA3AF" }} />;
        if (code >= 2 && code <= 3) return <CloudIcon sx={{ fontSize: 48, color: "#9CA3AF" }} />;
        if (code >= 51 && code <= 67) return <CloudIcon sx={{ fontSize: 48, color: "#60A5FA" }} />;
        if (code >= 80 && code <= 99) return <ThunderstormIcon sx={{ fontSize: 48, color: "#818CF8" }} />;
        if (code >= 71 && code <= 77) return <AcUnitIcon sx={{ fontSize: 48, color: "#93C5FD" }} />;
        return <CloudIcon sx={{ fontSize: 48, color: "#9CA3AF" }} />;
    };

    const getWeatherDescription = (code) => {
        if (!code) return "Clear";
        if (code === 0) return "Clear Sky";
        if (code === 1) return "Mainly Clear";
        if (code === 2 || code === 3) return "Partly Cloudy";
        if (code >= 51 && code <= 67) return "Rainy";
        if (code >= 80 && code <= 99) return "Thunderstorm";
        if (code >= 71 && code <= 77) return "Snowy";
        return "Cloudy";
    };

    return (
        <Card sx={{ flex: 1, minWidth: 300, maxWidth: 480, margin: 1, borderRadius: 3, boxShadow: "0 4px 12px rgba(165, 165, 165, 0.08)", transition: "all 0.3s ease", background: "#000", color: "white" }}>
            <CardContent>
                <Box sx={{ mb: 3 }}>
                    <Typography variant="h4" sx={{ fontWeight: "bold", mb: 0.5 }}>
                        {currentTime.toLocaleDateString("en-US", { weekday: "long" })}
                    </Typography>
                    <Typography variant="h6" sx={{ opacity: 0.9 }}>
                        {currentTime.toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" })}
                    </Typography>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 3 }}>
                    {!weatherLoading && weather ? (
                        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                            {getWeatherIcon(weather.weathercode)}
                            <Box>
                                <Typography variant="h2" sx={{ fontWeight: "bold", lineHeight: 1 }}>
                                    {Math.round(weather.temperature)}°
                                </Typography>
                                <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
                                    {getWeatherDescription(weather.weathercode)}
                                </Typography>
                            </Box>
                        </Box>
                    ) : (
                        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                            <WbSunnyIcon sx={{ fontSize: 64, color: "#FBBF24" }} />
                            <Box>
                                <Typography variant="h2" sx={{ fontWeight: "bold", lineHeight: 1 }}>--°</Typography>
                                <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>Loading...</Typography>
                            </Box>
                        </Box>
                    )}
                </Box>

                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 3, opacity: 0.9 }}>
                    <CalendarTodayIcon sx={{ fontSize: 18 }} />
                    <Typography variant="body2">UTeM, Melaka</Typography>
                </Box>

                {!weatherLoading && weather && (
                    <Box sx={{ display: "flex", gap: 3, padding: 2, backgroundColor: "rgba(255, 255, 255, 0.15)", borderRadius: 2, backdropFilter: "blur(10px)" }}>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <ThermostatIcon sx={{ fontSize: 20, opacity: 0.9 }} />
                            <Box>
                                <Typography variant="caption" sx={{ opacity: 0.8, fontSize: "0.65rem" }}>Feels like</Typography>
                                <Typography variant="body2" sx={{ fontWeight: "600" }}>{Math.round(weather.temperature)}°C</Typography>
                            </Box>
                        </Box>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <OpacityIcon sx={{ fontSize: 20, opacity: 0.9 }} />
                            <Box>
                                <Typography variant="caption" sx={{ opacity: 0.8, fontSize: "0.65rem" }}>Humidity</Typography>
                                <Typography variant="body2" sx={{ fontWeight: "600" }}>{weather.relativehumidity}%</Typography>
                            </Box>
                        </Box>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <AccessTimeIcon sx={{ fontSize: 20, opacity: 0.9 }} />
                            <Box>
                                <Typography variant="caption" sx={{ opacity: 0.8, fontSize: "0.65rem" }}>Time</Typography>
                                <Typography variant="body2" sx={{ fontWeight: "600", fontFamily: "monospace" }}>{formatTime(currentTime)}</Typography>
                            </Box>
                        </Box>
                    </Box>
                )}
            </CardContent>
        </Card>
    );
};
