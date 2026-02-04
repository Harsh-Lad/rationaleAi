import { AnalysisResult } from '@/types/analysis';

// Simulated delay to mimic API call
const MOCK_DELAY = 2000; // 2 seconds

// Pre-defined responses for common scenarios
const MOCK_RESPONSES: Record<string, AnalysisResult> = {
  // Response when text contains opinion words
  opinionated: {
    detected_bias_summary: "This text shows a strong personal opinion about the topic.",
    explanation_in_simple_language: "The writer uses words like 'amazing', 'terrible', or 'everyone knows' which tell us how THEY feel, not just the facts. It's like when your friend says 'Pizza is the BEST food ever!' - that's their opinion, not something everyone agrees on!",
    ethical_perspective: "Having opinions is okay! But when we're learning about something new, it helps to hear different sides of the story before making up our own minds.",
    suggested_balanced_view: "Try looking for articles that share facts from multiple viewpoints. Ask yourself: 'What would someone who disagrees say about this?'",
    tone_level: 4
  },

  // Response for balanced content
  balanced: {
    detected_bias_summary: "This text presents multiple viewpoints fairly.",
    explanation_in_simple_language: "Great news! This writing shows different sides of the topic. It's like a good referee in a game - they don't pick favorites and let everyone have a fair chance to be heard.",
    ethical_perspective: "Balanced information helps us think for ourselves and make good decisions based on all the facts, not just one person's view.",
    suggested_balanced_view: "This content already does a good job showing different perspectives. You can keep exploring by looking up more sources to confirm what you've learned.",
    tone_level: 2
  },

  // Response for emotional language
  emotional: {
    detected_bias_summary: "This text uses emotional language to influence how you feel.",
    explanation_in_simple_language: "This writing uses words that are meant to make you feel strong emotions - like scared, angry, or super excited. It's like when someone tells a spooky story and adds creepy music - the music makes it scarier, but it's not part of the actual story!",
    ethical_perspective: "Our feelings are important, but sometimes writers use emotional words to make us agree with them without thinking carefully. It's like adding extra seasoning to hide how food really tastes.",
    suggested_balanced_view: "Try reading this again, but imagine it without the dramatic words. What are the actual facts being shared? That can help you see the topic more clearly.",
    tone_level: 4
  },

  // Default/neutral response
  default: {
    detected_bias_summary: "This text contains some perspective that leans in a particular direction.",
    explanation_in_simple_language: "Every person who writes something has their own way of seeing the world - like how you and your friend might describe the same movie differently! This text shows one particular way of looking at the topic.",
    ethical_perspective: "It's natural for writers to have their own viewpoints. The important thing is to recognize when we're hearing one perspective vs. getting the full picture.",
    suggested_balanced_view: "A good detective looks for clues from everywhere! Try finding 2-3 other sources about this topic to see if they all tell the same story or if there are different angles.",
    tone_level: 3
  }
};

// Simple keyword detection for mock responses
function detectMockCategory(text: string): string {
  const lowerText = text.toLowerCase();

  // Check for strong opinion indicators
  const opinionWords = ['best', 'worst', 'amazing', 'terrible', 'everyone knows', 'obviously', 'clearly', 'always', 'never'];
  const opinionCount = opinionWords.filter(word => lowerText.includes(word)).length;
  if (opinionCount >= 2) return 'opinionated';

  // Check for emotional language
  const emotionalWords = ['shocking', 'outrageous', 'devastating', 'incredible', 'unbelievable', 'frightening', 'alarming'];
  const emotionalCount = emotionalWords.filter(word => lowerText.includes(word)).length;
  if (emotionalCount >= 1) return 'emotional';

  // Check for balanced indicators
  const balancedWords = ['however', 'on the other hand', 'some argue', 'others believe', 'according to', 'research shows'];
  const balancedCount = balancedWords.filter(word => lowerText.includes(word)).length;
  if (balancedCount >= 2) return 'balanced';

  return 'default';
}

export async function analyzeText(text: string): Promise<AnalysisResult> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, MOCK_DELAY));

  // Determine which mock response to use
  const category = detectMockCategory(text);

  return MOCK_RESPONSES[category];
}
