"use client";

import { useState, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Volume2, ChevronRight, ChevronLeft, CheckCircle2, X, Loader2 } from "lucide-react";
import { MALAYALAM_VOWELS, MALAYALAM_CONSONANTS } from "@/lib/constants";
import { useProgressManager } from "@/hooks/useProgressManager";

const ALL_ALPHABETS = [...MALAYALAM_VOWELS, ...MALAYALAM_CONSONANTS];
const TOTAL = ALL_ALPHABETS.length;

export default function AlphabetsLearningPage() {
  const router = useRouter();
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  // Use the new progress manager
  const {
    isLoading,
    error,
    currentIndex,
    learnedSet,
    markLetterCompleted,
    goToLetter,
    getCurrentLetter,
    getProgressStats,
    isAllLettersCompleted
  } = useProgressManager();

  const current = getCurrentLetter();
  const progressStats = getProgressStats();
  const progressPercent = progressStats.letters.percentage;
  const isVowelSection = currentIndex < MALAYALAM_VOWELS.length;

  const speak = useCallback(() => {
    if (!current || typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(current.letter);
    utterance.lang = "ml-IN";
    utterance.rate = 0.8;
    setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  }, [current]);

  const handleNext = async () => {
    if (!current) return;
    
    try {
      await markLetterCompleted(current.index);
      
      // Show success animation
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 1500);
      
      // Check for milestones
      const newProgress = getProgressStats();
      if (newProgress.letters.percentage > 0 && newProgress.letters.percentage % 25 === 0) {
        setTimeout(() => {
          alert(`🎉 Milestone reached! ${newProgress.letters.percentage}% of letters completed!`);
        }, 1600);
      }
    } catch (error) {
      console.error('Failed to update progress:', error);
      alert('Failed to save progress. Please try again.');
    }
  };

  const handleFinish = async () => {
    if (!current) return;
    
    try {
      await markLetterCompleted(current.index);
      router.push("/learn/words");
    } catch (error) {
      console.error('Failed to update progress:', error);
      alert('Failed to save progress. Please try again.');
    }
  };

  const goPrev = () => {
    if (currentIndex > 0) {
      goToLetter(currentIndex - 1);
    }
  };

  // Show loading state
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-600 mx-auto mb-4" />
          <p className="text-zinc-600">Loading your progress...</p>
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50">
        <div className="text-center">
          <p className="text-red-600 mb-4">Error loading progress: {error}</p>
          <Button onClick={() => window.location.reload()}>Retry</Button>
        </div>
      </div>
    );
  }

  // Show completion state
  if (isAllLettersCompleted()) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50">
        <div className="text-center">
          <div className="text-6xl mb-4">🎊</div>
          <h1 className="text-3xl font-bold text-indigo-600 mb-4">Congratulations!</h1>
          <p className="text-zinc-600 mb-6">You have completed all Malayalam letters!</p>
          <div className="space-x-4">
            <Button onClick={() => router.push("/learn/words")} className="bg-indigo-600 hover:bg-indigo-700">
              Learn Words Next →
            </Button>
            <Button variant="outline" onClick={() => router.push("/dashboard")}>
              Back to Dashboard
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (!current) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50">
        <p>No letter data available</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-50 flex flex-col">
      {/* Success Animation */}
      {showSuccess && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
          <div className="bg-emerald-500 text-white px-8 py-4 rounded-lg text-xl font-semibold">
            ✅ Great job! Letter learned!
          </div>
        </div>
      )}
      
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-zinc-200">
        <Button variant="ghost" size="icon" onClick={() => router.push("/dashboard")}>
          <X className="h-5 w-5 text-zinc-500" />
        </Button>
        <div className="flex flex-col items-center gap-1 flex-1 mx-6">
          <div className="flex justify-between w-full text-xs text-zinc-500 mb-1">
            <span>{isVowelSection ? "Vowels" : "Consonants"}</span>
            <span>{progressStats.letters.completed} / {TOTAL} learned</span>
          </div>
          <Progress value={progressPercent} className="h-2 w-full" />
        </div>
        <span className="text-sm font-semibold text-indigo-600 min-w-[40px] text-right">
          {progressPercent}%
        </span>
      </header>

      {/* Section label */}
      <div className="text-center mt-6">
        <span className="inline-block bg-indigo-100 text-indigo-700 text-xs font-semibold uppercase tracking-widest px-4 py-1 rounded-full">
          {isVowelSection ? "Vowels (സ്വരങ്ങൾ)" : "Consonants (വ്യഞ്ജനങ്ങൾ)"}
        </span>
        <p className="text-zinc-400 text-sm mt-1">{currentIndex + 1} of {TOTAL}</p>
      </div>

      {/* Flashcard */}
      <div className="flex flex-1 items-center justify-center px-4 py-8">
        <Card className="w-full max-w-sm shadow-xl border-zinc-200">
          <CardContent className="flex flex-col items-center gap-6 p-10">
            <div className="relative">
              <span className="text-[120px] font-bold text-zinc-900 leading-none select-none">
                {current.letter}
              </span>
              {current.isLearned && (
                <CheckCircle2 className="absolute -top-2 -right-4 h-7 w-7 text-emerald-500" />
              )}
            </div>
            <div className="text-center space-y-1">
              <p className="text-3xl font-semibold text-indigo-600">
                {current.transliteration.toUpperCase()}
              </p>
              <p className="text-sm text-zinc-500">{current.pronunciation}</p>
            </div>
            <Button
              onClick={speak}
              disabled={isSpeaking}
              className={`flex items-center gap-2 px-6 py-3 rounded-full text-base font-medium transition-all ${
                isSpeaking
                  ? "bg-indigo-300 cursor-not-allowed"
                  : "bg-indigo-600 hover:bg-indigo-700 hover:-translate-y-0.5 shadow-md shadow-indigo-200"
              }`}
            >
              <Volume2 className="h-5 w-5" />
              {isSpeaking ? "Playing..." : "Pronounce"}
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between px-6 pb-8 max-w-sm mx-auto w-full gap-4">
        <Button variant="outline" onClick={goPrev} disabled={currentIndex === 0} className="flex items-center gap-1">
          <ChevronLeft className="h-4 w-4" /> Prev
        </Button>
        {currentIndex === TOTAL - 1 ? (
          <Button onClick={handleFinish} className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl">
            Finish & Learn Words →
          </Button>
        ) : (
          <Button onClick={handleNext} className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl flex items-center justify-center gap-1">
            Got it! <ChevronRight className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Alphabet grid */}
      <div className="bg-white border-t border-zinc-100 px-4 py-4">
        <p className="text-xs text-zinc-400 text-center mb-3 font-medium uppercase tracking-wider">All Alphabets</p>
        <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
          {ALL_ALPHABETS.map((alpha, idx) => (
            <button
              key={idx}
              onClick={() => goToLetter(idx)}
              className={`w-10 h-10 rounded-lg text-lg font-bold transition-all border ${
                idx === currentIndex
                  ? "bg-indigo-600 text-white border-indigo-600 scale-110"
                  : learnedSet.has(idx)
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : "bg-zinc-50 text-zinc-700 border-zinc-200 hover:border-indigo-300"
              }`}
            >
              {alpha.letter}
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
