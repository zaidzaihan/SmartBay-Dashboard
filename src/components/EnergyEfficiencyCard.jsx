import {
  Box,
  Typography,
  Card,
  CardContent,
  LinearProgress,
  Divider,
} from "@mui/material";
import SpeedIcon from "@mui/icons-material/Speed";
import BoltIcon from "@mui/icons-material/Bolt";
import PowerIcon from "@mui/icons-material/Power";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useMemo } from "react";

const formatEnergy = (wh) => {
  if (wh == null) return "0";
  if (wh < 0.01) return `${(wh * 1000).toFixed(1)} mWh`; // DC low power
  return `${wh.toFixed(2)} Wh`;
};

export const EnergyEfficiencyCard = ({ bayData }) => {
  const {
    totalEnergyUsed,
    totalEnergySaved,
    efficiencyPercent,
    hasValidData,
  } = useMemo(() => {
    const validBays = bayData.filter(
      (bay) => bay.online && bay.hasValidEnergy
    );

    let usedWh = 0;
    let savedWh = 0;

    validBays.forEach((bay) => {
      usedWh += bay.accumulatedEnergyUsed ?? 0;
      savedWh += bay.accumulatedEnergySaved ?? 0;
    });

    const totalPossible = usedWh + savedWh;

    const efficiency =
      totalPossible > 0 ? (savedWh / totalPossible) * 100 : 0;

    return {
      totalEnergyUsed: usedWh,
      totalEnergySaved: savedWh,
      efficiencyPercent: efficiency,
      hasValidData: validBays.length > 0 && totalPossible > 0,
    };
  }, [bayData]);

  const onlineBays = bayData.filter((bay) => bay.online);
  const activeBays = onlineBays.filter((bay) => bay.active);

  const getColor = (score) =>
    score >= 80 ? "#10B981" : score >= 50 ? "#FBBF24" : "#EF4444";

  const getStatusText = (score) =>
    score >= 80 ? "Excellent" : score >= 50 ? "Good" : "Poor";

  const color = hasValidData ? getColor(efficiencyPercent) : "#6B7280";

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
          <SpeedIcon sx={{ fontSize: 28, color }} />
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Energy Efficiency
          </Typography>
        </Box>

        <Typography
          variant="caption"
          sx={{ opacity: 0.6, display: "block", mb: 3 }}
        >
          DC-aware efficiency (energy saved ÷ total possible)
        </Typography>

        {/* Main Metric */}
        <Box
          sx={{
            p: 3,
            borderRadius: 2,
            background: "#050505",
            border: "1px solid #1F2937",
            mb: 3,
            textAlign: "center",
          }}
        >
          {hasValidData ? (
            <>
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 700,
                  lineHeight: 1,
                  color,
                  mb: 1,
                }}
              >
                {efficiencyPercent.toFixed(1)}%
              </Typography>
              <Typography
                variant="body2"
                sx={{ opacity: 0.7, fontSize: "0.875rem" }}
              >
                {getStatusText(efficiencyPercent)} Performance
              </Typography>
            </>
          ) : (
            <>
              <Typography
                variant="h4"
                sx={{ fontWeight: 600, color: "#6B7280", mb: 1 }}
              >
                —
              </Typography>
              <Typography
                variant="body2"
                sx={{ opacity: 0.6, fontSize: "0.875rem" }}
              >
                Waiting for DC energy data…
              </Typography>
            </>
          )}
        </Box>

        {/* Progress Bar */}
        <Box sx={{ mb: 3 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
            <Typography
              variant="caption"
              sx={{ opacity: 0.6, fontWeight: 600 }}
            >
              Efficiency
            </Typography>
            {hasValidData && (
              <Typography variant="caption" sx={{ opacity: 0.6 }}>
                {formatEnergy(totalEnergySaved)} saved /{" "}
                {formatEnergy(totalEnergyUsed)} used
              </Typography>
            )}
          </Box>

          <LinearProgress
            variant="determinate"
            value={hasValidData ? efficiencyPercent : 0}
            sx={{
              height: 8,
              borderRadius: 4,
              backgroundColor: "#1F2937",
              "& .MuiLinearProgress-bar": {
                backgroundColor: color,
                borderRadius: 4,
              },
            }}
          />
        </Box>

        <Divider sx={{ borderColor: "#1F2937", mb: 3 }} />

        {/* Stats Grid */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 2,
          }}
        >
          {/* Active Bays */}
          <Box
            sx={{
              p: 1.5,
              borderRadius: 2,
              background: "#050505",
              border: "1px solid #1F2937",
              textAlign: "center",
            }}
          >
            <CheckCircleIcon
              sx={{ fontSize: 20, color: "#10B981", mb: 0.5 }}
            />
            <Typography variant="body2" sx={{ fontWeight: 700, mb: 0.25 }}>
              {activeBays.length}/{onlineBays.length}
            </Typography>
            <Typography
              variant="caption"
              sx={{ opacity: 0.6, fontSize: "0.65rem" }}
            >
              Active
            </Typography>
          </Box>

          {/* Energy Used */}
          <Box
            sx={{
              p: 1.5,
              borderRadius: 2,
              background: "#050505",
              border: "1px solid #1F2937",
              textAlign: "center",
            }}
          >
            <BoltIcon
              sx={{ fontSize: 20, color: "#FBBF24", mb: 0.5 }}
            />
            <Typography variant="body2" sx={{ fontWeight: 700, mb: 0.25 }}>
              {formatEnergy(totalEnergyUsed)}
            </Typography>
            <Typography
              variant="caption"
              sx={{ opacity: 0.6, fontSize: "0.65rem" }}
            >
              Used
            </Typography>
          </Box>

          {/* Energy Saved */}
          <Box
            sx={{
              p: 1.5,
              borderRadius: 2,
              background: "#050505",
              border: "1px solid #1F2937",
              textAlign: "center",
            }}
          >
            <PowerIcon
              sx={{ fontSize: 20, color: "#10B981", mb: 0.5 }}
            />
            <Typography variant="body2" sx={{ fontWeight: 700, mb: 0.25 }}>
              {formatEnergy(totalEnergySaved)}
            </Typography>
            <Typography
              variant="caption"
              sx={{ opacity: 0.6, fontSize: "0.65rem" }}
            >
              Saved
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};
