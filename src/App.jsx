import React from "react";
import { Sidebar } from "./components/Sidebar";
import { Box } from "@mui/material";
import { Routes, Route } from "react-router-dom";
import { Dashboard } from "./pages/Dashboard";
import { LivePower } from "./pages/LivePower";
import { History } from "./pages/History";

function App() {
  return (
    <Box sx={{ display: "flex", minHeight: "100vh", width: "100vw"}}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, p: 3}}>
        <Routes>
          <Route path="/" element={<Dashboard/>}/>
          <Route path="/live-power" element={<LivePower/>}/>
          <Route path="/history" element={<History/>}/>
        </Routes>
      </Box>
    </Box>
  );
}

export default App;
