import { Note } from '../types';

export function calculateAnalytics(note: Note) {
  const words = note.content.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const charCount = note.content.length;
  
  // Reading time (avg 200 wpm)
  const readingTime = Math.ceil(wordCount / 200);
  
  // Complexity score (very basic: avg word length)
  const avgWordLength = wordCount > 0 ? charCount / wordCount : 0;
  const complexity = Math.min(100, Math.max(0, (avgWordLength - 3) * 20));
  
  // Productivity score (based on content length and update frequency - mock for now)
  const productivity = Math.min(100, (wordCount / 500) * 100);
  
  // Keywords (simple frequency analysis)
  const stopWords = new Set(['the', 'and', 'a', 'to', 'of', 'in', 'is', 'it', 'that', 'with', 'as', 'for', 'was', 'on', 'are', 'by', 'at', 'be', 'this', 'have', 'from', 'or', 'one', 'had', 'word', 'but', 'not', 'what', 'all', 'were', 'we', 'when', 'your', 'can', 'said', 'there', 'use', 'an', 'each', 'which', 'she', 'do', 'how', 'their', 'if', 'will', 'up', 'other', 'about', 'out', 'many', 'then', 'them', 'these', 'so', 'some', 'her', 'would', 'make', 'like', 'him', 'into', 'time', 'has', 'look', 'two', 'more', 'write', 'go', 'see', 'number', 'no', 'way', 'could', 'my', 'than', 'first', 'water', 'been', 'call', 'who', 'oil', 'its', 'now', 'find', 'long', 'down', 'day', 'did', 'get', 'come', 'made', 'may', 'part']);
  
  const wordFreq: Record<string, number> = {};
  words.forEach(w => {
    const clean = w.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (clean && clean.length > 3 && !stopWords.has(clean)) {
      wordFreq[clean] = (wordFreq[clean] || 0) + 1;
    }
  });
  
  const keywords = Object.entries(wordFreq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([word]) => word);

  return {
    wordCount,
    charCount,
    readingTime,
    complexity,
    productivity,
    keywords
  };
}
