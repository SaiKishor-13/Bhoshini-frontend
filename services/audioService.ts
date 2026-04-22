import { apiClient } from "./api";
import type { PronunciationScore } from "@/types";

export const evaluatePronunciation = async (
  audioBlob: Blob, 
  targetWord: string
): Promise<PronunciationScore> => {
  
  const formData = new FormData();
  formData.append("audio", audioBlob, "recording.webm");
  formData.append("targetText", targetWord);

  // We do NOT use apiClient here because we are sending FormData (multipart/form-data),
  // which requires the browser to set the boundary headers automatically.
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_GATEWAY_URL}/evaluate-audio`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("auth_token")}`,
    },
    body: formData,
  });

  if (!response.ok) throw new Error("Audio evaluation failed");
  
  return response.json();
};