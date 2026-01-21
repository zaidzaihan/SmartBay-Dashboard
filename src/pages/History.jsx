import React, { useContext, useState, useMemo } from "react";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import HistoryIcon from "@mui/icons-material/History";
import {
    Box,
    Typography,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    Paper,
    Chip,
    Select,
    MenuItem,
    FormControl,
    InputLabel,
    Button,
    TextField,
    InputAdornment,
    Container,
} from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import PauseIcon from "@mui/icons-material/Pause";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import SearchIcon from "@mui/icons-material/Search";
import { BayContext } from "../context/BayProvider";
import { LineChart, Line, YAxis } from "recharts";

export const History = () => {
    const { bayHistory, bayData } = useContext(BayContext);

    const [filterBay, setFilterBay] = useState("all");
    const [paused, setPaused] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");

    // ===== Filtered history based on selected bay, pause state & search =====
    const filteredHistory = useMemo(() => {
        if (paused) return [];

        let filtered = filterBay === "all"
            ? bayHistory
            : bayHistory.filter((h) => h.bayId === filterBay);

        if (searchTerm) {
            const search = searchTerm.toLowerCase();
            filtered = filtered.filter(
                (h) =>
                    h.bayId.toString().includes(search) ||
                    h.mode.toLowerCase().includes(search) ||
                    h.time.toLowerCase().includes(search) ||
                    (h.active && "on".includes(search)) ||
                    (!h.active && "off".includes(search))
            );
        }

        return filtered;
    }, [bayHistory, filterBay, paused, searchTerm]);

    // ===== CSV Export =====
    const exportCSV = () => {
        if (filteredHistory.length === 0) return;
        const header = ["Time", "Bay", "Mode", "Active", "Power", "Fan Override", "Light Override"];
        const rows = filteredHistory.map((row) => [
            row.time,
            row.bayId,
            row.mode,
            row.active ? "ON" : "OFF",
            row.power?.toFixed(1) ?? "--",
            row.fan_override ? "YES" : "NO",
            row.light_override ? "YES" : "NO",
        ]);
        const csvContent =
            "data:text/csv;charset=utf-8," +
            [header, ...rows].map((e) => e.join(",")).join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `bay_history_${Date.now()}.csv`);
        document.body.appendChild(link);
        link.click();
        link.remove();
    };

    return (
        <Box
            sx={{
                background: "#000",
                height: "100vh",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
            }}
        >
            <Container
                maxWidth="xl"
                sx={{
                    pt: 4,
                    pb: 3,
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                    overflow: "hidden",
                }}
            >
                {/* Header Section */}
                <Box sx={{ mb: 3, flexShrink: 0 }}>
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
                            History
                        </Typography>
                    </Box>

                    {/* Page Title */}
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
                        <HistoryIcon sx={{ fontSize: 32, color: "#10B981" }} />
                        <Box>
                            <Typography
                                variant="h4"
                                sx={{
                                    fontWeight: 700,
                                    letterSpacing: -0.5,
                                    color: "white",
                                }}
                            >
                                History
                            </Typography>
                            <Typography
                                variant="body2"
                                sx={{
                                    color: "#9CA3AF",
                                    mt: 0.5,
                                }}
                            >
                                Real-time MQTT event stream
                            </Typography>
                        </Box>
                    </Box>

                    {/* Controls */}
                    <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", alignItems: "center" }}>
                        <TextField
                            size="small"
                            placeholder="Search..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SearchIcon sx={{ color: "#6B7280" }} />
                                    </InputAdornment>
                                ),
                            }}
                            sx={{
                                minWidth: 240,
                                "& .MuiOutlinedInput-root": {
                                    background: "#111827",
                                    color: "white",
                                    "& fieldset": {
                                        borderColor: "#1F2937",
                                    },
                                    "&:hover fieldset": {
                                        borderColor: "#374151",
                                    },
                                    "&.Mui-focused fieldset": {
                                        borderColor: "#10B981",
                                    },
                                },
                            }}
                        />

                        <FormControl size="small" sx={{ minWidth: 140 }}>
                            <InputLabel
                                sx={{
                                    color: "#9CA3AF",
                                    "&.Mui-focused": { color: "#10B981" },
                                }}
                            >
                                Bay Filter
                            </InputLabel>
                            <Select
                                value={filterBay}
                                onChange={(e) => setFilterBay(e.target.value)}
                                label="Bay Filter"
                                sx={{
                                    color: "white",
                                    background: "#111827",
                                    "& .MuiOutlinedInput-notchedOutline": {
                                        borderColor: "#1F2937",
                                    },
                                    "&:hover .MuiOutlinedInput-notchedOutline": {
                                        borderColor: "#374151",
                                    },
                                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                                        borderColor: "#10B981",
                                    },
                                }}
                            >
                                <MenuItem value="all">All Bays</MenuItem>
                                {bayData.map((bay) => (
                                    <MenuItem key={bay.bayId} value={bay.bayId}>
                                        Bay {bay.bayId}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>

                        <Button
                            startIcon={paused ? <PlayArrowIcon /> : <PauseIcon />}
                            variant="outlined"
                            onClick={() => setPaused(!paused)}
                            sx={{
                                borderColor: "#1F2937",
                                color: paused ? "#10B981" : "#9CA3AF",
                                "&:hover": {
                                    borderColor: "#374151",
                                    background: "rgba(16, 185, 129, 0.1)",
                                },
                            }}
                        >
                            {paused ? "Resume" : "Pause"}
                        </Button>

                        <Button
                            startIcon={<DownloadIcon />}
                            variant="contained"
                            onClick={exportCSV}
                            sx={{
                                background: "#10B981",
                                "&:hover": { background: "#059669" },
                            }}
                        >
                            Export CSV
                        </Button>

                        <Box sx={{ ml: "auto", color: "#6B7280", fontSize: "0.875rem" }}>
                            {filteredHistory.length} events
                        </Box>
                    </Box>
                </Box>

                {/* Table Container - Scrollable */}
                <Paper
                    sx={{
                        background: "#050505",
                        borderRadius: 2,
                        border: "1px solid #1F2937",
                        flex: 1,
                        display: "flex",
                        flexDirection: "column",
                        overflow: "hidden",
                    }}
                >
                    <Box sx={{ overflow: "auto", flex: 1 }}>
                        <Table size="small" stickyHeader>
                            <TableHead>
                                <TableRow>
                                    <TableCell sx={head}>Time</TableCell>
                                    <TableCell sx={head}>Bay</TableCell>
                                    <TableCell sx={head}>Mode</TableCell>
                                    <TableCell sx={head}>Active</TableCell>
                                    <TableCell sx={head}>Power</TableCell>
                                    <TableCell sx={head}>Overrides</TableCell>
                                    <TableCell sx={head}>Trend</TableCell>
                                </TableRow>
                            </TableHead>

                            <TableBody>
                                {filteredHistory.map((row, idx) => {
                                    const sparklineData = bayHistory
                                        .filter((h) => h.bayId === row.bayId)
                                        .slice(-10)
                                        .map((h) => ({ power: h.power ?? 0 }));

                                    return (
                                        <TableRow key={idx} hover sx={{ "&:hover": { background: "#0A0A0A" } }}>
                                            <TableCell sx={cell}>{row.time}</TableCell>
                                            <TableCell sx={cell}>Bay {row.bayId}</TableCell>
                                            <TableCell sx={cell}>{row.mode}</TableCell>
                                            <TableCell sx={cell}>
                                                <Chip
                                                    label={row.active ? "ON" : "OFF"}
                                                    size="small"
                                                    sx={{
                                                        background: row.active ? "#10B981" : "#374151",
                                                        color: "white",
                                                        fontSize: "0.65rem",
                                                    }}
                                                />
                                            </TableCell>
                                            <TableCell sx={cell}>{row.power?.toFixed(1) ?? "--"} W</TableCell>
                                            <TableCell sx={cell}>
                                                <Box sx={{ display: "flex", gap: 0.5, flexWrap: "wrap" }}>
                                                    {row.fan_override && (
                                                        <Chip label="Fan" size="small" sx={overrideChip} />
                                                    )}
                                                    {row.light_override && (
                                                        <Chip label="Light" size="small" sx={overrideChip} />
                                                    )}
                                                </Box>
                                            </TableCell>
                                            <TableCell sx={cell}>
                                                <Box sx={{ width: 80, height: 30 }}>
                                                    <LineChart data={sparklineData} width={80} height={30}>
                                                        <YAxis hide domain={['dataMin - 5', 'dataMax + 5']} />
                                                        <Line
                                                            type="monotone"
                                                            dataKey="power"
                                                            stroke="#FBBF24"
                                                            strokeWidth={2}
                                                            dot={false}
                                                        />
                                                    </LineChart>
                                                </Box>
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}

                                {filteredHistory.length === 0 && (
                                    <TableRow>
                                        <TableCell
                                            colSpan={7}
                                            sx={{ textAlign: "center", color: "#6B7280", py: 8 }}
                                        >
                                            {paused ? "Stream paused" : searchTerm ? "No matching events found" : "Waiting for MQTT data..."}
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </Box>
                </Paper>
            </Container>
        </Box>
    );
};

const head = {
    color: "#9CA3AF",
    fontSize: "0.75rem",
    fontWeight: 600,
    borderBottom: "1px solid #1F2937",
    background: "#020202",
    position: "sticky",
    top: 0,
    zIndex: 1,
};

const cell = {
    color: "white",
    fontSize: "0.8rem",
    borderBottom: "1px solid #111827",
};

const overrideChip = {
    background: "#7C2D12",
    color: "white",
    fontSize: "0.6rem",
};
