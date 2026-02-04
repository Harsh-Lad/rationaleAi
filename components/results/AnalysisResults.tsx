'use client';

import React from 'react';
import { AnalysisResult } from '@/types/analysis';
import { CharacterDialogue } from '@/components/characters/CharacterDialogue';
import { BiasCard } from './BiasCard';
import { ToneIndicator } from './ToneIndicator';
import { BalancedViewCard } from './BalancedViewCard';
import { Card } from '@/components/ui/Card';
import { StoryResults } from './StoryResults';

interface AnalysisResultsProps {
  result: AnalysisResult;
}

export function AnalysisResults({ result }: AnalysisResultsProps) {
  // Use the new story-based results if available
  if (result.story_narrative && result.character_dialogues && result.character_dialogues.length > 0) {
    return <StoryResults result={result} />;
  }

  // Fallback to the original results format
  return (
    <div className="space-y-8">
      {/* Character introduces results */}
      <CharacterDialogue
        character="owl"
        text="I've finished analyzing the content! Let me show you what I found."
        isTyping={true}
      />

      {/* Bias summary */}
      <BiasCard
        title="What I Noticed"
        content={result.detected_bias_summary}
        icon="🔍"
        delay={0.2}
      />

      {/* Simple explanation */}
      <BiasCard
        title="Here's What That Means"
        content={result.explanation_in_simple_language}
        icon="💭"
        delay={0.4}
      />

      {/* Tone indicator */}
      <Card className="mt-6">
        <ToneIndicator level={result.tone_level} />
      </Card>

      {/* Ethical perspective */}
      <BiasCard
        title="Why This Matters"
        content={result.ethical_perspective}
        icon="🌟"
        delay={0.6}
      />

      {/* Balanced view suggestion */}
      <BalancedViewCard suggestion={result.suggested_balanced_view} delay={0.8} />
    </div>
  );
}
