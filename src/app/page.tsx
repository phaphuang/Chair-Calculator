"use client";

import { useState } from "react";

interface CalculationResult {
  chairsPerRow: number;
  numberOfRows: number;
  totalChairs: number;
  usableWidth: number;
  usableDepth: number;
}

export default function Home() {
  const [chairWidth, setChairWidth] = useState<string>("");
  const [chairDepth, setChairDepth] = useState<string>("");
  const [distanceBetweenChairs, setDistanceBetweenChairs] = useState<string>("");
  const [distanceBetweenRows, setDistanceBetweenRows] = useState<string>("");
  const [roomWidth, setRoomWidth] = useState<string>("");
  const [roomHeight, setRoomHeight] = useState<string>("");
  const [frontSpace, setFrontSpace] = useState<string>("");
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [error, setError] = useState<string>("");

  const calculate = () => {
    setError("");
    setResult(null);

    const cw = parseFloat(chairWidth);
    const cd = parseFloat(chairDepth);
    const dbc = parseFloat(distanceBetweenChairs);
    const dbr = parseFloat(distanceBetweenRows);
    const rw = parseFloat(roomWidth);
    const rh = parseFloat(roomHeight);
    const fs = parseFloat(frontSpace);

    if ([cw, cd, dbc, dbr, rw, rh, fs].some((v) => isNaN(v) || v < 0)) {
      setError("Please fill in all fields with valid positive numbers.");
      return;
    }

    if (cw <= 0 || cd <= 0 || rw <= 0 || rh <= 0) {
      setError("Chair size and room dimensions must be greater than zero.");
      return;
    }

    const usableWidth = rw;
    const usableDepth = rh - fs;

    if (usableDepth <= 0) {
      setError("Front space is larger than or equal to the room depth. No space for chairs.");
      return;
    }

    // Chairs per row: first chair takes chairWidth, each additional takes (distanceBetweenChairs + chairWidth)
    const chairsPerRow = Math.max(0, 1 + Math.floor((usableWidth - cw) / (cw + dbc)));

    // Number of rows: first row takes chairDepth, each additional takes (distanceBetweenRows + chairDepth)
    const numberOfRows = Math.max(0, 1 + Math.floor((usableDepth - cd) / (cd + dbr)));

    if (chairsPerRow <= 0 || numberOfRows <= 0) {
      setError("The room is too small to fit any chairs with the given dimensions.");
      return;
    }

    const totalChairs = chairsPerRow * numberOfRows;

    setResult({
      chairsPerRow,
      numberOfRows,
      totalChairs,
      usableWidth,
      usableDepth,
    });
  };

  const reset = () => {
    setChairWidth("");
    setChairDepth("");
    setDistanceBetweenChairs("");
    setDistanceBetweenRows("");
    setRoomWidth("");
    setRoomHeight("");
    setFrontSpace("");
    setResult(null);
    setError("");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12 sm:py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-500/20 border border-blue-500/30 mb-6">
            <svg
              className="w-8 h-8 text-blue-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
              />
            </svg>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            Chair Calculator
          </h1>
          <p className="mt-3 text-slate-400 text-lg">
            Estimate how many chairs fit in your room
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Input Form */}
          <div className="space-y-6">
            {/* Room Dimensions */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-blue-300 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                </svg>
                Room Dimensions
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <InputField
                  label="Width (m)"
                  value={roomWidth}
                  onChange={setRoomWidth}
                  placeholder="e.g. 10"
                />
                <InputField
                  label="Depth (m)"
                  value={roomHeight}
                  onChange={setRoomHeight}
                  placeholder="e.g. 15"
                />
              </div>
            </div>

            {/* Chair Dimensions */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-blue-300 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5" />
                </svg>
                Chair Size
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <InputField
                  label="Width (m)"
                  value={chairWidth}
                  onChange={setChairWidth}
                  placeholder="e.g. 0.45"
                />
                <InputField
                  label="Depth (m)"
                  value={chairDepth}
                  onChange={setChairDepth}
                  placeholder="e.g. 0.45"
                />
              </div>
            </div>

            {/* Spacing */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-blue-300 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
                Spacing
              </h2>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <InputField
                    label="Between chairs (m)"
                    value={distanceBetweenChairs}
                    onChange={setDistanceBetweenChairs}
                    placeholder="e.g. 0.05"
                  />
                  <InputField
                    label="Between rows (m)"
                    value={distanceBetweenRows}
                    onChange={setDistanceBetweenRows}
                    placeholder="e.g. 0.3"
                  />
                </div>
                <InputField
                  label="Front wall space (m)"
                  value={frontSpace}
                  onChange={setFrontSpace}
                  placeholder="e.g. 2"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                onClick={calculate}
                className="flex-1 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 active:scale-[0.98]"
              >
                Calculate
              </button>
              <button
                onClick={reset}
                className="px-6 py-3 rounded-xl border border-white/10 hover:bg-white/5 text-slate-300 font-medium transition-all duration-200 active:scale-[0.98]"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Results Panel */}
          <div className="lg:sticky lg:top-8 lg:self-start">
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-5 mb-6">
                <p className="text-red-300 text-sm font-medium">{error}</p>
              </div>
            )}

            {result ? (
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 space-y-6">
                <h2 className="text-lg font-semibold text-blue-300">Results</h2>

                {/* Total Chairs - Hero Number */}
                <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/20 rounded-2xl p-6 text-center">
                  <p className="text-sm text-blue-300 font-medium uppercase tracking-wider mb-1">
                    Total Estimated Chairs
                  </p>
                  <p className="text-6xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                    {result.totalChairs}
                  </p>
                </div>

                {/* Detail Cards */}
                <div className="grid grid-cols-2 gap-3">
                  <DetailCard label="Chairs per Row" value={result.chairsPerRow} />
                  <DetailCard label="Number of Rows" value={result.numberOfRows} />
                  <DetailCard label="Usable Width" value={`${result.usableWidth} m`} />
                  <DetailCard label="Usable Depth" value={`${result.usableDepth.toFixed(2)} m`} />
                </div>

                {/* Visual Layout */}
                <div>
                  <h3 className="text-sm font-medium text-slate-400 mb-3">Layout Preview</h3>
                  <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 overflow-auto max-h-64">
                    <ChairGrid rows={result.numberOfRows} cols={result.chairsPerRow} />
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-12 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-800 mb-4">
                  <svg className="w-8 h-8 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-slate-400 text-sm">
                  Fill in the dimensions and click <strong>Calculate</strong> to see results.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

function InputField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-300 mb-1.5">
        {label}
      </label>
      <input
        type="number"
        min="0"
        step="any"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-slate-800/50 border border-white/10 rounded-lg px-3 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all text-sm"
      />
    </div>
  );
}

function DetailCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-slate-800/30 rounded-xl p-3 text-center">
      <p className="text-xs text-slate-400 mb-0.5">{label}</p>
      <p className="text-xl font-bold text-white">{value}</p>
    </div>
  );
}

function ChairGrid({ rows, cols }: { rows: number; cols: number }) {
  const maxDisplay = 20;
  const displayRows = Math.min(rows, maxDisplay);
  const displayCols = Math.min(cols, maxDisplay);

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-center mb-2">
        <div className="bg-yellow-500/20 border border-yellow-500/30 rounded px-3 py-1 text-xs text-yellow-300 font-medium">
          FRONT (Wall/Stage)
        </div>
      </div>
      {Array.from({ length: displayRows }).map((_, rowIdx) => (
        <div key={rowIdx} className="flex justify-center gap-1 flex-wrap">
          {Array.from({ length: displayCols }).map((_, colIdx) => (
            <div
              key={colIdx}
              className="w-4 h-4 rounded-sm bg-blue-400/60 border border-blue-400/40"
              title={`Row ${rowIdx + 1}, Seat ${colIdx + 1}`}
            />
          ))}
          {cols > maxDisplay && (
            <span className="text-xs text-slate-500 self-center ml-1">
              +{cols - maxDisplay}
            </span>
          )}
        </div>
      ))}
      {rows > maxDisplay && (
        <p className="text-xs text-slate-500 text-center mt-1">
          +{rows - maxDisplay} more rows
        </p>
      )}
    </div>
  );
}
