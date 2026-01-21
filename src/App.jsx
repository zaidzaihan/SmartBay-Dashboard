// App.jsx
import React from "react";
import { Sidebar } from "./components/Sidebar";
import { Box } from "@mui/material";
import { Routes, Route } from "react-router-dom";
import { Dashboard } from "./pages/Dashboard";
import { LivePower } from "./pages/LivePower";
import { History } from "./pages/History";
import { BayProvider } from "./context/BayProvider";
const SIDEBAR_WIDTH = 250;

function App() {
  return (
    <BayProvider>
      <Box sx={{ display: "flex", minHeight: `${SIDEBAR_WIDTH}px`, width: "100vw" }}>
        <Sidebar width={SIDEBAR_WIDTH} />
        <Box sx={{ flexGrow: 1, marginLeft: "250px" }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/live-power" element={<LivePower />} />
            <Route path="/history" element={<History />} />
          </Routes>
        </Box>
      </Box>
    </BayProvider>
  );
}

export default App;
