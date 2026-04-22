"use client";

import { useEffect, useState } from "react";

export default function WaveformVisualizer({ isRecording }: { isRecording: boolean }) {
  const [bars, setBars] = useState<number[]>(Array(5).fill(20));

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        // Generate random heights to simulate audio waves
        setBars(bars.map(() => Math.floor(Math.random() * 60) + 10));
      }, 100);
    } else {
      setBars(Array(5).fill(10)); // Reset to flat
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  return (
    <div className="flex h-12 items-center justify-center gap-1">
      {bars.map((height, i) => (
        <div
          key={i}
          className={`w-1.5 rounded-full transition-all duration-100 ${
            isRecording ? "bg-indigo-500" : "bg-zinc-300"
          }`}
          style={{ height: `${height}%` }}
        />
      ))}
    </div>
  );
}