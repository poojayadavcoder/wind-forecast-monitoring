"use client";

import React, { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format } from "date-fns";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { fetchPowerData } from "../lib/fetchPowerData";
import { mergePowerData } from "../lib/mergePowerData";

const CalendarIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none"
  >
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
    <line x1="16" x2="16" y1="2" y2="6" />
    <line x1="8" x2="8" y1="2" y2="6" />
    <line x1="3" x2="21" y1="10" y2="10" />
  </svg>
);

export default function PowerDashboard() {
  const [startTime, setStartTime] = useState(
    new Date("2024-01-01T00:00:00.000Z")
  );
  const [endTime, setEndTime] = useState(
    new Date("2024-01-03T00:00:00.000Z")
  );
  const [horizon, setHorizon] = useState(24);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const { actualResult, forecastResult } = await fetchPowerData(
          startTime,
          endTime,
          horizon
        );
        const mergedData = mergePowerData(actualResult, forecastResult);
        setData(mergedData);
      } catch (e) {
        console.error("Error fetching data", e);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [startTime, endTime, horizon]);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-100 shadow-md rounded-md z-50">
          <p className="text-gray-500 text-sm mb-1">
            {format(new Date(label), "MMM dd, HH:mm")}
          </p>
          {payload.map((entry, index) =>
            entry.value != null ? (
              <p
                key={index}
                style={{ color: entry.color }}
                className="text-sm font-medium"
              >
                {entry.name}: {entry.value?.toFixed(1)} MW
              </p>
            ) : null
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full max-w-[1000px] mx-auto p-8 bg-white rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.02)] font-sans border border-gray-50 mt-10">

      {/* Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-8">

        {/* Date Pickers */}
        <div className="flex gap-4 w-full md:w-auto">
          <div className="flex flex-col gap-2">
            <label className="text-[11px] font-bold text-gray-400 tracking-wider">
              START TIME (UTC)
            </label>
            <div className="relative">
              <DatePicker
                selected={startTime}
                onChange={(date) => setStartTime(date)}
                showTimeSelect
                dateFormat="MM/dd/yyyy hh:mm aa"
                className="w-full md:w-52 px-4 py-2.5 border border-gray-200 rounded-lg text-gray-600 text-sm focus:outline-none focus:ring-1 focus:ring-gray-300 cursor-pointer bg-white"
              />
              <CalendarIcon />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[11px] font-bold text-gray-400 tracking-wider">
              END TIME (UTC)
            </label>
            <div className="relative">
              <DatePicker
                selected={endTime}
                onChange={(date) => setEndTime(date)}
                showTimeSelect
                dateFormat="MM/dd/yyyy hh:mm aa"
                className="w-full md:w-52 px-4 py-2.5 border border-gray-200 rounded-lg text-gray-600 text-sm focus:outline-none focus:ring-1 focus:ring-gray-300 cursor-pointer bg-white"
              />
              <CalendarIcon />
            </div>
          </div>
        </div>

        {/* Slider */}
        <div className="flex flex-col gap-2 w-full md:w-[450px]">
          <div className="flex justify-between items-center w-full">
            <label className="text-[11px] font-bold text-gray-400 tracking-wider">
              FORECAST HORIZON
            </label>
            <span className="text-[11px] font-bold text-gray-500 tracking-wider">
              {horizon} HOURS
            </span>
          </div>
          <div className="relative pt-3 pb-6">
            <input
              type="range"
              min="0"
              max="48"
              step="1"
              value={horizon}
              onChange={(e) => setHorizon(parseInt(e.target.value))}
              className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-medium text-gray-400 mt-4 absolute w-full px-1">
              <span>0h</span>
              <span>12h</span>
              <span>24h</span>
              <span>36h</span>
              <span>48h</span>
            </div>
          </div>
        </div>
      </div>

      {/* Chart Header */}
      <div className="flex justify-between items-center mb-8">
        <h2
          className="text-xl text-gray-600 italic font-serif"
          style={{ fontFamily: "Georgia, serif" }}
        >
          Generation vs. Target
        </h2>
        <div className="flex items-center gap-6 text-[13px] text-gray-500 font-medium">
          <div className="flex items-center gap-2">
            <div className="w-3 h-[3px] bg-[#7ba28a] rounded-sm"></div>
            <span>Actual Generation</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-0 border-t-2 border-dashed border-[#889dae]"></div>
            <span>Forecast</span>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="h-[350px] flex items-center justify-center text-gray-400 text-sm">
          Loading data...
        </div>
      )}

      {/* Chart */}
      {!loading && (
        <div className="h-[350px] w-full ml-[-20px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{ top: 20, right: 20, left: 10, bottom: 20 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#f0f0f0"
              />
              <XAxis
                dataKey="time"
                type="number"
                domain={["dataMin", "dataMax"]}
                tickFormatter={(unixTime) =>
                  format(new Date(unixTime), "HH:mm")
                }
                tick={{ fill: "#a3a3a3", fontSize: 11, fontWeight: 500 }}
                tickLine={false}
                axisLine={false}
                dy={15}
                minTickGap={50}
              />
              <YAxis
                tick={{ fill: "#a3a3a3", fontSize: 11, fontWeight: 500 }}
                tickLine={false}
                axisLine={false}
                dx={-10}
                domain={["auto", "auto"]}
                label={{
                  value: "Power (MW)",
                  angle: -90,
                  position: "insideLeft",
                  fill: "#a3a3a3",
                  fontSize: 12,
                  dy: 50,
                  dx: -25,
                }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="forecast"
                name="Forecast"
                stroke="#889dae"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
                activeDot={false}
                connectNulls={true}
              />
              <Line
                type="monotone"
                dataKey="actual"
                name="Actual Generation"
                stroke="#7ba28a"
                strokeWidth={2}
                dot={false}
                activeDot={{
                  r: 5,
                  fill: "#fff",
                  stroke: "#7ba28a",
                  strokeWidth: 2,
                }}
                connectNulls={true}
              />
            </LineChart>
          </ResponsiveContainer>
          <div className="text-center text-[11px] font-medium text-gray-400 mt-2 ml-10">
            Target Time End (UTC)
          </div>
        </div>
      )}

    </div>
  );
}
