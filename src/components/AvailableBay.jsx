import { Card, CardContent, Typography, Box, Divider } from "@mui/material";
import GolfCourseIcon from "@mui/icons-material/GolfCourse";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import DonutSmallIcon from "@mui/icons-material/DonutSmall";

export const AvailableBay = ({ bayData = [] }) => {
    const occupied = bayData.filter((b) => b?.active).length;
    const total = bayData.length || 0;
    const available = Math.max(total - occupied, 0);
    const occupancyRate = total > 0 ? ((occupied / total) * 100).toFixed(0) : 0;

    const segmentGap = 4;
    const segmentWidth = 24;
    const segmentHeight = 32;
    const svgPadding = 8;

    const svgWidth =
        svgPadding * 2 + total * segmentWidth + (total - 1) * segmentGap;
    const svgHeight = segmentHeight + svgPadding * 2;

    return (
        <Card
            sx={{
                borderRadius: 3,
                background: "#000",
                color: "white",
                boxShadow: "0 8px 24px rgba(0,0,0,0.6)",
                border: "1px solid #1F2937",
            }}
        >
            <CardContent>
                {/* Header */}
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1 }}>
                    <GolfCourseIcon sx={{ fontSize: 28, color: "#10B981" }} />
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        Bay Availability
                    </Typography>
                </Box>

                <Typography
                    variant="caption"
                    sx={{ opacity: 0.6, display: "block", mb: 3 }}
                >
                    Live occupancy status
                </Typography>

                {/* Stats Grid */}
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: "repeat(3, 1fr)",
                        gap: 2,
                        mb: 3,
                    }}
                >
                    {/* Available */}
                    <Box
                        sx={{
                            p: 2,
                            borderRadius: 2,
                            background: "#050505",
                            border: "1px solid #1F2937",
                            textAlign: "center",
                        }}
                    >
                        <CheckCircleIcon sx={{ fontSize: 24, color: "#10B981", mb: 0.5 }} />
                        <Typography variant="h5" sx={{ fontWeight: 700, color: "#10B981" }}>
                            {available}
                        </Typography>
                        <Typography variant="caption" sx={{ opacity: 0.7 }}>
                            Available
                        </Typography>
                    </Box>

                    {/* Occupied */}
                    <Box
                        sx={{
                            p: 2,
                            borderRadius: 2,
                            background: "#050505",
                            border: "1px solid #1F2937",
                            textAlign: "center",
                        }}
                    >
                        <CancelIcon sx={{ fontSize: 24, color: "#EF4444", mb: 0.5 }} />
                        <Typography variant="h5" sx={{ fontWeight: 700, color: "#EF4444" }}>
                            {occupied}
                        </Typography>
                        <Typography variant="caption" sx={{ opacity: 0.7 }}>
                            Occupied
                        </Typography>
                    </Box>

                    {/* Occupancy Rate — FIXED */}
                    <Box
                        sx={{
                            p: 2,
                            borderRadius: 2,
                            background: "#050505",
                            border: "1px solid #1F2937",
                            textAlign: "center",
                        }}
                    >
                        <DonutSmallIcon
                            sx={{ fontSize: 24, color: "#FBBF24", mb: 0.5 }}
                        />
                        <Typography
                            variant="h5"
                            sx={{ fontWeight: 700, color: "#FBBF24" }}
                        >
                            {occupancyRate}%
                        </Typography>
                        <Typography variant="caption" sx={{ opacity: 0.7 }}>
                            Occupancy
                        </Typography>
                    </Box>
                </Box>

                <Divider sx={{ borderColor: "#1F2937", mb: 3 }} />

                {/* Bay Visual Strip */}
                <Box>
                    <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1.5 }}>
                        <Typography variant="caption" sx={{ opacity: 0.6, fontWeight: 600 }}>
                            Bay Status
                        </Typography>
                        <Typography variant="caption" sx={{ opacity: 0.6 }}>
                            {total} bays total
                        </Typography>
                    </Box>

                    <Box
                        sx={{
                            p: 2,
                            borderRadius: 2,
                            background: "#050505",
                            border: "1px solid #1F2937",
                            overflowX: "auto",
                        }}
                    >
                        <svg
                            width={svgWidth}
                            height={svgHeight}
                            style={{ display: "block", margin: "0 auto" }}
                        >
                            {bayData.map((bay, i) => {
                                const isOccupied = bay?.active;
                                const x = svgPadding + i * (segmentWidth + segmentGap);
                                const y = svgPadding;

                                return (
                                    <g key={bay?.bayId ?? i}>
                                        <rect
                                            x={x}
                                            y={y}
                                            width={segmentWidth}
                                            height={segmentHeight}
                                            rx={4}
                                            fill={isOccupied ? "#450a0a" : "#064e3b"}
                                            stroke={isOccupied ? "#EF4444" : "#10B981"}
                                            strokeWidth="2"
                                        />
                                        <text
                                            x={x + segmentWidth / 2}
                                            y={y + segmentHeight / 2 + 4}
                                            textAnchor="middle"
                                            fontSize="11"
                                            fontWeight="700"
                                            fill={isOccupied ? "#EF4444" : "#10B981"}
                                        >
                                            {bay?.bayId}
                                        </text>
                                    </g>
                                );
                            })}
                        </svg>
                    </Box>
                </Box>
            </CardContent>
        </Card>
    );
};
