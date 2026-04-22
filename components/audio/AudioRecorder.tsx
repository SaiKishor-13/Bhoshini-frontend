"use client";

import { Button } from "@/components/ui/button";
import { Mic, Square } from "lucide-react";
import { useAudioRecorder } from "@/hooks/useAudioRecorder";
import WaveformVisualizer from "./WaveformVisualizer";

interface AudioRecorderProps {
  onRecordingComplete: (blob: Blob) => void;
}

export default function AudioRecorder({ onRecordingComplete }: AudioRecorderProps) {
  const { isRecording, startRecording, stopRecording, audioBlob } = useAudioRecorder();

  const handleToggle = () => {
    if (isRecording) {
      stopRecording();
      if (audioBlob) onRecordingComplete(audioBlob);
    } else {
      startRecording();
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <WaveformVisualizer isRecording={isRecording} />
      <Button
        size="lg"
        onClick={handleToggle}
        className={`h-20 w-20 rounded-full shadow-lg transition-all duration-300 ${
          isRecording 
            ? "bg-rose-500 hover:bg-rose-600 animate-pulse scale-105" 
            : "bg-indigo-600 hover:bg-indigo-700 hover:-translate-y-1"
        }`}
      >
        {isRecording ? <Square className="h-8 w-8 fill-white" /> : <Mic className="h-8 w-8" />}
      </Button>
    </div>
  );
}