import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Divider,
  IconButton,
} from "@mui/material";

import PowerSettingsNewIcon from "@mui/icons-material/PowerSettingsNew";
import BoltIcon from "@mui/icons-material/Bolt";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import NightsStayIcon from "@mui/icons-material/NightsStay";
import LightbulbIcon from "@mui/icons-material/Lightbulb";
import AirIcon from "@mui/icons-material/Air";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PowerIcon from "@mui/icons-material/Power";

export const BayStatusCard = ({ bayData, onControl }) => {
  const formatUptime = (seconds) => {
    if (!seconds) return "0s";
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;

    if (h > 0) return `${h}h ${m}m ${s}s`;
    if (m > 0) return `${m}m ${s}s`;
    return `${s}s`;
  };

  return (
    <Card
      sx={{
        flex: 1,
        minWidth: 320,
        borderRadius: 3,
        background: "#000",
        color: "white",
        boxShadow: "0 8px 24px rgba(0,0,0,0.6)",
      }}
    >
      <CardContent>
        {/* ===== TITLE ===== */}
        <Typography variant="h5" fontWeight="bold">
          Bay Control
        </Typography>
        <Typography variant="caption" sx={{ opacity: 0.6 }}>
          Auto / Override aware controls
        </Typography>

        <Divider sx={{ my: 2, borderColor: "#1F2937" }} />

        {/* ===== GRID ===== */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr", lg: "1fr 1fr 1fr 1fr" },
            gap: 2,
          }}
        >
          {bayData.map((bay) => {
            const {
              bayId,
              active,
              dark,
              mode,
              power,
              current,
              fan_override,
              light_override,
              device_uptime,
              active_uptime,
            } = bay;

            const systemOn = active;
            const fanOn = systemOn && !fan_override;
            const lightOn = (mode === "NIGHT" && systemOn) || light_override;

            return (
              <Box
                key={bayId}
                sx={{
                  borderRadius: 2,
                  overflow: "hidden",
                  background: "#0B0B0B",
                  border: systemOn
                    ? "2px solid #10B981"
                    : "1px solid #1F2937",
                }}
              >
                {/* ===== HEADER BAR ===== */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    px: 2,
                    py: 1.2,
                    background: "#050505",
                    borderBottom: "1px solid #1F2937",
                  }}
                >
                  <Typography fontWeight="bold">Bay {bayId}</Typography>

                  <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                    <Chip
                      label={mode}
                      size="small"
                      icon={
                        dark ? (
                          <NightsStayIcon sx={{ color: "#60A5FA" }} />
                        ) : (
                          <WbSunnyIcon sx={{ color: "#FBBF24" }} />
                        )
                      }
                      sx={{
                        background: "#111827",
                        color: "white",
                        fontSize: "0.65rem",
                      }}
                    />

                    <IconButton
                      size="small"
                      onClick={() =>
                        onControl?.(
                          bayId,
                          systemOn ? "system:off" : "system:on"
                        )
                      }
                      sx={{
                        color: systemOn ? "#10B981" : "#6B7280",
                      }}
                    >
                      <PowerSettingsNewIcon />
                    </IconButton>
                  </Box>
                </Box>

                {/* ===== BODY ===== */}
                <Box sx={{ p: 2 }}>
                  {/* UPTIME SECTION */}
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 1.5,
                      mb: 2,
                    }}
                  >
                    {/* Device Uptime */}
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        px: 1.5,
                        py: 1,
                        borderRadius: 1.5,
                        background: "#050505",
                        border: "1px solid #1F2937",
                      }}
                    >
                      <PowerIcon sx={{ color: "#60A5FA", fontSize: "1rem" }} />
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="caption" sx={{ opacity: 0.6, display: "block", fontSize: "0.65rem", lineHeight: 1.2 }}>
                          Device
                        </Typography>
                        <Typography variant="caption" fontWeight="bold" sx={{ fontFamily: "monospace", fontSize: "0.7rem", lineHeight: 1.2 }}>
                          {formatUptime(device_uptime || 0)}
                        </Typography>
                      </Box>
                    </Box>

                    {/* Active Uptime */}
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        px: 1.5,
                        py: 1,
                        borderRadius: 1.5,
                        background: "#050505",
                        border: "1px solid #1F2937",
                      }}
                    >
                      <AccessTimeIcon sx={{ color: "#10B981", fontSize: "1rem" }} />
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="caption" sx={{ opacity: 0.6, display: "block", fontSize: "0.65rem", lineHeight: 1.2 }}>
                          Active
                        </Typography>
                        <Typography variant="caption" fontWeight="bold" sx={{ fontFamily: "monospace", fontSize: "0.7rem", lineHeight: 1.2 }}>
                          {formatUptime(active_uptime || 0)}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                  {/* DEVICES */}
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 2,
                      mb: 2,
                    }}
                  >
                    {/* LIGHT */}
                    <Box
                      sx={{
                        p: 1.5,
                        borderRadius: 2,
                        background: "#050505",
                        textAlign: "center",
                        border: "1px solid #1F2937",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                      }}
                    >
                      <IconButton
                        size="small"
                        onClick={() =>
                          onControl?.(
                            bayId,
                            light_override ? "light:auto" : "light:on"
                          )
                        }
                        sx={{
                          color: lightOn ? "#FBBF24" : "#374151",
                          mb: 0.5,
                        }}
                      >
                        <LightbulbIcon />
                      </IconButton>

                      <Typography variant="caption">Light</Typography>

                      <Chip
                        label={light_override ? "OVERRIDE" : "AUTO"}
                        size="small"
                        sx={{
                          mt: 0.5,
                          background: light_override
                            ? "#F59E0B"
                            : "#1F2937",
                          color: "white",
                          fontSize: "0.6rem",
                        }}
                      />
                    </Box>

                    {/* FAN */}
                    <Box
                      sx={{
                        p: 1.5,
                        borderRadius: 2,
                        background: "#050505",
                        textAlign: "center",
                        border: "1px solid #1F2937",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                      }}
                    >
                      <IconButton
                        size="small"
                        onClick={() =>
                          onControl?.(
                            bayId,
                            fan_override ? "fan:auto" : "fan:off"
                          )
                        }
                        sx={{
                          color: fanOn ? "#10B981" : "#374151",
                          mb: 0.5,
                        }}
                      >
                        <AirIcon />
                      </IconButton>

                      <Typography variant="caption">Fan</Typography>

                      <Chip
                        label={fan_override ? "OVERRIDE OFF" : "AUTO"}
                        size="small"
                        sx={{
                          mt: 0.5,
                          background: fan_override
                            ? "#EF4444"
                            : "#1F2937",
                          color: "white",
                          fontSize: "0.6rem",
                        }}
                      />
                    </Box>
                  </Box>

                  {/* POWER & CURRENT BAR */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-around",
                      px: 1.5,
                      py: 1.5,
                      borderRadius: 1.5,
                      background: "#000",
                      border: "1px solid #1F2937",
                    }}
                  >
                    {/* Power */}
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 0.75,
                      }}
                    >
                      <BoltIcon sx={{ color: "#FBBF24", fontSize: "1.2rem" }} />
                      <Box>
                        <Typography variant="caption" sx={{ opacity: 0.6, display: "block", lineHeight: 1.2 }}>
                          Power
                        </Typography>
                        <Typography variant="body2" fontWeight="bold" sx={{ lineHeight: 1.2 }}>
                          {power?.toFixed(1) ?? "--"} W
                        </Typography>
                      </Box>
                    </Box>

                    {/* Divider */}
                    <Typography sx={{ color: "#fff", opacity: 0.2, mx: 0.5 }}>
                      |
                    </Typography>

                    {/* Current */}
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 0.75,
                      }}
                    >
                      <BoltIcon sx={{ color: "#FBBF24", fontSize: "1.2rem" }} />
                      <Box>
                        <Typography variant="caption" sx={{ opacity: 0.6, display: "block", lineHeight: 1.2 }}>
                          Current
                        </Typography>
                        <Typography variant="body2" fontWeight="bold" sx={{ lineHeight: 1.2 }}>
                          {current?.toFixed(1) ?? "--"} A
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Box>
      </CardContent>
    </Card>
  );
};