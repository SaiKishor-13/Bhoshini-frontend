import { apiClient } from "./api";
import type { LessonResponse } from "@/types";

export const getLessonById = async (lessonId: string): Promise<LessonResponse> => {
  return apiClient<LessonResponse>(`/lessons/${lessonId}`, {
    method: "GET",
  });
};

export const getRecommendedLesson = async (): Promise<LessonResponse> => {
  return apiClient<LessonResponse>(`/lessons/next`, {
    method: "GET",
  });
};