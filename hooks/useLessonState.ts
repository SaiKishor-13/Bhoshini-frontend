import { useState } from "react";
import { useRouter } from "next/navigation";

export const useLessonState = (totalSteps: number, lessonId: string) => {
  const [currentStep, setCurrentStep] = useState(1);
  const router = useRouter();

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
    } else {
      // Lesson complete, route back to dashboard or to a success page
      router.push(`/dashboard?completed=${lessonId}`);
    }
  };

  const resetStep = () => setCurrentStep(1);

  return { currentStep, nextStep, resetStep, isComplete: currentStep > totalSteps };
};