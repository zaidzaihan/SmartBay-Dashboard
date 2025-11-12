import { Card, CardContent, Typography, Box, Chip } from "@mui/material";
import PowerIcon from "@mui/icons-material/Power";
import BoltIcon from "@mui/icons-material/Bolt";

export const BayStatusCard = ({ bayId, data }) => {
  const isOccupied = data.status === "ON";
  
  return (
    <Card 
      sx={{ 
        minWidth: 300,
        maxWidth: 480,
        borderRadius: 3,
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        background: isOccupied 
          ? "#10B981"  // Green for occupied/active
          : "#E5E7EB",  // Light gray for vacant
        color: isOccupied ? "white" : "#2d3748",
        transition: "all 0.3s ease",
        border: isOccupied ? "none" : "1px solid #e2e8f0",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: isOccupied 
            ? "0 12px 24px rgba(102, 126, 234, 0.4)"
            : "0 8px 16px rgba(0,0,0,0.12)",
        }
      }}
    >
      <CardContent>
        {/* Header with Bay ID and Status Chip */}
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
          <Typography variant="h5" sx={{ fontWeight: "bold" }}>
            Bay {bayId}
          </Typography>
          <Chip 
            label={isOccupied ? "OCCUPIED" : "AVAILABLE"}
            size="small"
            sx={{ 
              backgroundColor: isOccupied ? "#EF4444" : "#14B8A6",
              color: "white",
              fontWeight: "600",
              fontSize: "0.7rem",
              letterSpacing: "0.5px"
            }}
          />
        </Box>

        {/* Status Icon and Text */}
        <Box sx={{ 
          display: "flex", 
          alignItems: "center", 
          gap: 1,
          mb: 2,
          padding: 1.5,
          backgroundColor: isOccupied 
            ? "rgba(255, 255, 255, 0.2)" 
            : "rgba(255, 255, 255, 0.8)",
          borderRadius: 2,
          backdropFilter: "blur(10px)",
          border: isOccupied ? "1px solid rgba(255,255,255,0.3)" : "1px solid rgba(0,0,0,0.06)"
        }}>
          <PowerIcon sx={{ 
            fontSize: 40,
            color: isOccupied ? "#fff" : "#64748b"
          }} />
          <Box>
            <Typography 
              variant="caption" 
              sx={{ 
                opacity: isOccupied ? 0.9 : 0.7,
                fontWeight: 500,
                textTransform: "uppercase",
                fontSize: "0.65rem",
                letterSpacing: "0.5px"
              }}
            >
              Status
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: "bold", lineHeight: 1 }}>
              {data.status || "OFF"}
            </Typography>
          </Box>
        </Box>

        {/* Power Consumption */}
        <Box sx={{ 
          display: "flex", 
          alignItems: "center", 
          gap: 1,
          padding: 1.5,
          backgroundColor: isOccupied 
            ? "rgba(255, 255, 255, 0.2)" 
            : "rgba(255, 255, 255, 0.8)",
          borderRadius: 2,
          backdropFilter: "blur(10px)",
          border: isOccupied ? "1px solid rgba(255,255,255,0.3)" : "1px solid rgba(0,0,0,0.06)"
        }}>
          <BoltIcon sx={{ 
            fontSize: 32, 
            color: isOccupied ? "#fbbf24" : "#f59e0b" 
          }} />
          <Box>
            <Typography 
              variant="caption" 
              sx={{ 
                opacity: isOccupied ? 0.9 : 0.7,
                fontWeight: 500,
                textTransform: "uppercase",
                fontSize: "0.65rem",
                letterSpacing: "0.5px"
              }}
            >
              Power Usage
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: "bold", lineHeight: 1 }}>
              {data.power || 0} <Typography component="span" variant="body2">W</Typography>
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};