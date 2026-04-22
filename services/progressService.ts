import { apiClient } from "./api";

export interface AlphabetProgress {
  lastIndex: number;
  learnedIndexes: number[];
}

// New comprehensive progress interface matching backend
export interface UserProgressData {
  email: string;
  progress: {
    overallProgress: number;
    categories: {
      letters: {
        completed: number;
        total: number;
        percentage: number;
        completedItems: string[];
      };
      words: {
        completed: number;
        total: number;
        percentage: number;
        completedItems: string[];
      };
      sentences: {
        completed: number;
        total: number;
        percentage: number;
        completedItems: string[];
      };
    };
    lastActivity: string;
  };
}

// Get user's comprehensive progress
export const getUserProgress = async (email: string): Promise<UserProgressData> => {
  return apiClient<UserProgressData>(`/progress/${email}`, { method: "GET", requireAuth: false });
};

// Update progress when user completes an item
export const updateProgress = async (email: string, category: 'letters' | 'words' | 'sentences', itemId: string): Promise<UserProgressData> => {
  return apiClient<UserProgressData>(`/progress`, {
    method: "POST",
    body: JSON.stringify({ email, category, itemId }),
    requireAuth: false
  });
};

// Legacy functions for backward compatibility
export const getAlphabetProgress = async (): Promise<AlphabetProgress> => {
  try {
    // Get user email from session or localStorage
    const userEmail = getUserEmail();
    if (!userEmail) {
      return { lastIndex: 0, learnedIndexes: [] };
    }

    const progressData = await getUserProgress(userEmail);
    const lettersProgress = progressData.progress.categories.letters;
    
    // Convert new format to legacy format
    const learnedIndexes = lettersProgress.completedItems.map(letter => {
      // Map letter to index based on your constants
      const allAlphabets = [...MALAYALAM_VOWELS, ...MALAYALAM_CONSONANTS].map(a => a.letter);
      return allAlphabets.indexOf(letter);
    }).filter(index => index !== -1);
    
    const lastIndex = Math.max(0, ...learnedIndexes, 0);
    
    return {
      lastIndex: lastIndex < learnedIndexes.length ? lastIndex + 1 : lastIndex,
      learnedIndexes
    };
  } catch (error) {
    console.error('Error getting alphabet progress:', error);
    return { lastIndex: 0, learnedIndexes: [] };
  }
};

export const saveAlphabetProgress = async (lastIndex: number, learnedIndexes: number[]): Promise<void> => {
  try {
    const userEmail = getUserEmail();
    if (!userEmail) return;

    // Convert indexes to actual letters
    const allAlphabets = [...MALAYALAM_VOWELS, ...MALAYALAM_CONSONANTS];
    const newlyLearnedLetter = allAlphabets[lastIndex - 1]?.letter;
    
    if (newlyLearnedLetter) {
      await updateProgress(userEmail, 'letters', newlyLearnedLetter);
    }
  } catch (error) {
    console.error('Error saving alphabet progress:', error);
  }
};

// Helper function to get user email (implement based on your auth system)
function getUserEmail(): string | null {
  // Try to get from localStorage first (for demo)
  const email = localStorage.getItem('userEmail');
  if (email) return email;
  
  // Try to get from session storage
  const sessionEmail = sessionStorage.getItem('userEmail');
  if (sessionEmail) return sessionEmail;
  
  // You might want to get this from your auth context/session
  // For now, return a default for testing
  return 'demo@example.com';
}

// Import constants (you'll need to import these at the top)
const MALAYALAM_VOWELS = [
  { letter: "അ", transliteration: "a", pronunciation: "a (as in 'apple')" },
  { letter: "ആ", transliteration: "aa", pronunciation: "aa (as in 'father')" },
  { letter: "ഇ", transliteration: "i", pronunciation: "i (as in 'it')" },
  { letter: "ഈ", transliteration: "ee", pronunciation: "ee (as in 'feet')" },
  { letter: "ഉ", transliteration: "u", pronunciation: "u (as in 'put')" },
  { letter: "ഊ", transliteration: "oo", pronunciation: "oo (as in 'food')" },
  { letter: "ഋ", transliteration: "ru", pronunciation: "ru (as in 'rude')" },
  { letter: "എ", transliteration: "e", pronunciation: "e (as in 'egg')" },
  { letter: "ഏ", transliteration: "ae", pronunciation: "ae (as in 'say')" },
  { letter: "ഐ", transliteration: "ai", pronunciation: "ai (as in 'aisle')" },
  { letter: "ഒ", transliteration: "o", pronunciation: "o (as in 'off')" },
  { letter: "ഓ", transliteration: "oo", pronunciation: "oo (as in 'go')" },
  { letter: "ഔ", transliteration: "au", pronunciation: "au (as in 'out')" },
  { letter: "അം", transliteration: "am", pronunciation: "am (nasal sound)" },
  { letter: "അഃ", transliteration: "ah", pronunciation: "ah (aspirated)" },
];

const MALAYALAM_CONSONANTS = [
  { letter: "ക", transliteration: "ka", pronunciation: "ka (as in 'kite')" },
  { letter: "ഖ", transliteration: "kha", pronunciation: "kha (aspirated k)" },
  { letter: "ഗ", transliteration: "ga", pronunciation: "ga (as in 'gate')" },
  { letter: "ഘ", transliteration: "gha", pronunciation: "gha (aspirated g)" },
  { letter: "ങ", transliteration: "nga", pronunciation: "nga (as in 'sing')" },
  { letter: "ച", transliteration: "cha", pronunciation: "cha (as in 'chair')" },
  { letter: "ഛ", transliteration: "chha", pronunciation: "chha (aspirated ch)" },
  { letter: "ജ", transliteration: "ja", pronunciation: "ja (as in 'jar')" },
  { letter: "ഝ", transliteration: "jha", pronunciation: "jha (aspirated j)" },
  { letter: "ഞ", transliteration: "nya", pronunciation: "nya (as in 'canyon')" },
  { letter: "ട", transliteration: "ta", pronunciation: "ta (retroflex t)" },
  { letter: "ഠ", transliteration: "tha", pronunciation: "tha (aspirated retroflex t)" },
  { letter: "ഡ", transliteration: "da", pronunciation: "da (retroflex d)" },
  { letter: "ഢ", transliteration: "dha", pronunciation: "dha (aspirated retroflex d)" },
  { letter: "ണ", transliteration: "na", pronunciation: "na (retroflex n)" },
  { letter: "ത", transliteration: "tha", pronunciation: "tha (as in 'thin')" },
  { letter: "ഥ", transliteration: "thha", pronunciation: "thha (aspirated th)" },
  { letter: "ദ", transliteration: "dha", pronunciation: "dha (as in 'the')" },
  { letter: "ധ", transliteration: "dhha", pronunciation: "dhha (aspirated dh)" },
  { letter: "ന", transliteration: "na", pronunciation: "na (as in 'name')" },
  { letter: "പ", transliteration: "pa", pronunciation: "pa (as in 'pan')" },
  { letter: "ഫ", transliteration: "pha", pronunciation: "pha (as in 'phone')" },
  { letter: "ബ", transliteration: "ba", pronunciation: "ba (as in 'ball')" },
  { letter: "ഭ", transliteration: "bha", pronunciation: "bha (aspirated b)" },
  { letter: "മ", transliteration: "ma", pronunciation: "ma (as in 'man')" },
  { letter: "യ", transliteration: "ya", pronunciation: "ya (as in 'yes')" },
  { letter: "ര", transliteration: "ra", pronunciation: "ra (rolled r)" },
  { letter: "ല", transliteration: "la", pronunciation: "la (as in 'lamp')" },
  { letter: "വ", transliteration: "va", pronunciation: "va (as in 'van')" },
  { letter: "ശ", transliteration: "sha", pronunciation: "sha (as in 'shoe')" },
  { letter: "ഷ", transliteration: "sha", pronunciation: "sha (retroflex sh)" },
  { letter: "സ", transliteration: "sa", pronunciation: "sa (as in 'sun')" },
  { letter: "ഹ", transliteration: "ha", pronunciation: "ha (as in 'hat')" },
  { letter: "ള", transliteration: "la", pronunciation: "la (retroflex l)" },
  { letter: "ഴ", transliteration: "zha", pronunciation: "zha (unique Malayalam sound)" },
  { letter: "റ", transliteration: "ra", pronunciation: "ra (trilled r)" },
];
