import React, { createContext, useEffect, useState, useRef } from "react";
import { fetchBays, connectBaysWebSocket, subscribeBays } from "../api.jsx";

export const BayContext = createContext();

const MAX_HISTORY = 200;
const MIN_DELTA_HOURS = 0.00001; // ~0.036s → allow very small DC loads

export const BayProvider = ({ children }) => {
    const [bayData, setBayData] = useState([]);
    const [bayHistory, setBayHistory] = useState([]);
    const [error, setError] = useState(null);

    const [weather, setWeather] = useState(null);
    const [weatherLoading, setWeatherLoading] = useState(true);

    const lastUpdateRef = useRef({});

    // -------------------- INITIAL LOAD --------------------
    useEffect(() => {
        const loadBays = async () => {
            try {
                const bays = await fetchBays();

                const mapped = bays.map((bay) => ({
                    bayId: bay.bay,
                    online: bay.online ?? false,
                    active: bay.active ?? false,
                    fan_override: bay.fan_override ?? false,
                    light_override: bay.light_override ?? false,

                    current: bay.current ?? 0, // A
                    power: bay.power ?? 0,     // W
                    maxPower: bay.maxPower ?? 5,

                    mode: bay.mode,
                    dark: bay.dark,

                    device_uptime: bay.device_uptime ?? 0,
                    active_uptime: bay.active_uptime ?? 0,

                    accumulatedEnergyUsed: 0,   // Wh
                    accumulatedEnergySaved: 0, // Wh
                    hasValidEnergy: false,
                }));

                mapped.forEach((bay) => {
                    lastUpdateRef.current[bay.bayId] = null;
                });

                setBayData(mapped);
            } catch (err) {
                console.error(err);
                setError("Failed to load bay data");
            }
        };

        loadBays();
        connectBaysWebSocket();

        const unsubscribe = subscribeBays((msg) => {
            if (!msg?.data) return;

            const now = Date.now();

            setBayData((prev) =>
                prev.map((bay) => {
                    if (bay.bayId !== msg.bay_id) return bay;

                    const lastTime = lastUpdateRef.current[bay.bayId];

                    // first packet → sync only
                    if (!lastTime) {
                        lastUpdateRef.current[bay.bayId] = now;
                        return { ...bay, ...msg.data };
                    }

                    const deltaHours = (now - lastTime) / 3600000;
                    lastUpdateRef.current[bay.bayId] = now;

                    if (deltaHours < MIN_DELTA_HOURS) {
                        return { ...bay, ...msg.data };
                    }

                    const isActive = msg.data.active ?? bay.active ?? false;

                    const powerW =
                        (msg.data.power ??
                            (msg.data.current && msg.data.voltage
                                ? msg.data.current * msg.data.voltage
                                : bay.power) ??
                            0) * (isActive ? 1 : 0);

                    const maxPower = msg.data.maxPower ?? bay.maxPower ?? 5;

                    // ---- ENERGY IN Wh (NOT kWh internally) ----
                    const energyUsedWh = powerW * deltaHours;
                    const energySavedWh = Math.max(
                        maxPower * deltaHours - energyUsedWh,
                        0
                    );

                    return {
                        ...bay,
                        ...msg.data,

                        active: isActive,
                        power: powerW,
                        maxPower,

                        accumulatedEnergyUsed:
                            bay.accumulatedEnergyUsed + energyUsedWh,
                        accumulatedEnergySaved:
                            bay.accumulatedEnergySaved + energySavedWh,

                        hasValidEnergy: true,
                    };
                })
            );

            // -------------------- HISTORY --------------------
            setBayHistory((prev) => [
                {
                    time: new Date().toLocaleTimeString(),
                    bayId: msg.bay_id,
                    ...msg.data,
                },
                ...prev.slice(0, MAX_HISTORY - 1),
            ]);
        });

        return () => unsubscribe();
    }, []);

    // -------------------- WEATHER --------------------
    useEffect(() => {
        const fetchWeather = async () => {
            try {
                const lat = 2.3108;
                const lon = 102.3194;

                const response = await fetch(
                    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=auto`
                );
                const data = await response.json();
                setWeather(data.current_weather);
            } catch (err) {
                console.error("Weather fetch error:", err);
            } finally {
                setWeatherLoading(false);
            }
        };

        fetchWeather();
        const interval = setInterval(fetchWeather, 600000);
        return () => clearInterval(interval);
    }, []);

    return (
        <BayContext.Provider
            value={{
                bayData,
                bayHistory,
                error,
                weather,
                weatherLoading,
            }}
        >
            {children}
        </BayContext.Provider>
    );
};
