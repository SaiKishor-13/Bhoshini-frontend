import { useState, useEffect, useCallback } from 'react';
import { getUserProgress, updateProgress, UserProgressData } from '@/services/progressService';
import { MALAYALAM_VOWELS, MALAYALAM_CONSONANTS } from '@/lib/constants';
import { AuthHelper } from '@/lib/auth';

const ALL_ALPHABETS = [...MALAYALAM_VOWELS, ...MALAYALAM_CONSONANTS];

export interface ProgressState {
  isLoading: boolean;
  error: string | null;
  progressData: UserProgressData | null;
  currentIndex: number;
  learnedSet: Set<number>;
}

export const useProgressManager = (userEmail?: string) => {
  const [state, setState] = useState<ProgressState>({
    isLoading: true,
    error: null,
    progressData: null,
    currentIndex: 0,
    learnedSet: new Set<number>()
  });

  // Get user email from various sources
  const getEffectiveUserEmail = useCallback(() => {
    if (userEmail) return userEmail;
    return AuthHelper.getUserEmailOrDemo();
  }, [userEmail]);

  // Load progress from backend
  const loadProgress = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, isLoading: true, error: null }));

      const email = getEffectiveUserEmail();
      const progressData = await getUserProgress(email);

      // Convert completed letters to indexes
      const completedLetters = progressData.progress.categories.letters.completedItems || [];
      const learnedIndexes = completedLetters.map(letter => {
        return ALL_ALPHABETS.findIndex(alpha => alpha.letter === letter);
      }).filter(index => index !== -1);

      // Set current index to next unlearned letter
      const nextIndex = learnedIndexes.length > 0 ? Math.max(...learnedIndexes) + 1 : 0;
      const currentIndex = nextIndex >= ALL_ALPHABETS.length ? ALL_ALPHABETS.length - 1 : nextIndex;

      setState({
        isLoading: false,
        error: null,
        progressData,
        currentIndex,
        learnedSet: new Set(learnedIndexes)
      });

      return progressData;
    } catch (error) {
      console.error('Error loading progress:', error);
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Failed to load progress'
      }));
      return null;
    }
  }, [getEffectiveUserEmail]);

  // Mark current letter as completed
  const markLetterCompleted = useCallback(async (letterIndex: number) => {
    try {
      const email = getEffectiveUserEmail();
      const letter = ALL_ALPHABETS[letterIndex]?.letter;

      if (!letter) {
        throw new Error('Invalid letter index');
      }

      // Update backend
      const updatedProgressData = await updateProgress(email, 'letters', letter);

      // Update local state
      setState(prev => {
        const newLearnedSet = new Set(prev.learnedSet).add(letterIndex);
        const nextIndex = letterIndex + 1;

        return {
          ...prev,
          progressData: updatedProgressData,
          currentIndex: nextIndex >= ALL_ALPHABETS.length ? letterIndex : nextIndex,
          learnedSet: newLearnedSet
        };
      });

      return updatedProgressData;
    } catch (error) {
      console.error('Error marking letter completed:', error);
      setState(prev => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Failed to update progress'
      }));
      throw error;
    }
  }, [getEffectiveUserEmail]);

  // Navigate to specific letter
  const goToLetter = useCallback((index: number) => {
    if (index >= 0 && index < ALL_ALPHABETS.length) {
      setState(prev => ({ ...prev, currentIndex: index }));
    }
  }, []);

  // Get current letter info
  const getCurrentLetter = useCallback(() => {
    const { currentIndex } = state;
    if (currentIndex >= ALL_ALPHABETS.length) return null;

    return {
      ...ALL_ALPHABETS[currentIndex],
      index: currentIndex,
      isLearned: state.learnedSet.has(currentIndex),
      isVowel: currentIndex < MALAYALAM_VOWELS.length
    };
  }, [state.currentIndex, state.learnedSet]);

  // Get progress statistics
  const getProgressStats = useCallback(() => {
    const { progressData, learnedSet } = state;

    if (!progressData) {
      return {
        overall: 0,
        letters: { completed: 0, total: ALL_ALPHABETS.length, percentage: 0 },
        words: { completed: 0, total: 100, percentage: 0 },
        sentences: { completed: 0, total: 50, percentage: 0 }
      };
    }

    return {
      overall: progressData.progress.overallProgress,
      letters: progressData.progress.categories.letters,
      words: progressData.progress.categories.words,
      sentences: progressData.progress.categories.sentences
    };
  }, [state.progressData]);

  // Check if all letters are completed
  const isAllLettersCompleted = useCallback(() => {
    return state.learnedSet.size >= ALL_ALPHABETS.length;
  }, [state.learnedSet]);

  // Reset progress (for testing)
  const resetProgress = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentIndex: 0,
      learnedSet: new Set<number>()
    }));
  }, []);

  // Load progress on mount
  useEffect(() => {
    loadProgress();
  }, [loadProgress]);

  return {
    // State
    isLoading: state.isLoading,
    error: state.error,
    currentIndex: state.currentIndex,
    learnedSet: state.learnedSet,
    progressData: state.progressData,

    // Actions
    loadProgress,
    markLetterCompleted,
    goToLetter,
    resetProgress,

    // Computed values
    getCurrentLetter,
    getProgressStats,
    isAllLettersCompleted,

    // Utilities
    totalLetters: ALL_ALPHABETS.length,
    allAlphabets: ALL_ALPHABETS
  };
};

export default useProgressManager;
