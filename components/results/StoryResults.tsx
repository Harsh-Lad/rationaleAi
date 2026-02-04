'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Character } from '../characters/Character';
import { AnalysisResult, CharacterDialogue } from '@/types/analysis';

interface StoryResultsProps {
  result: AnalysisResult;
}

export function StoryResults({ result }: StoryResultsProps) {
  const [currentDialogueIndex, setCurrentDialogueIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const dialogues = result.character_dialogues || [];
  const currentDialogue = dialogues[currentDialogueIndex];

  // Auto-advance dialogues
  useEffect(() => {
    if (!isAutoPlaying || !dialogues.length) return;

    const timer = setTimeout(() => {
      if (currentDialogueIndex < dialogues.length - 1) {
        setCurrentDialogueIndex(prev => prev + 1);
      } else {
        setIsAutoPlaying(false);
      }
    }, 4000); // 4 seconds per dialogue

    return () => clearTimeout(timer);
  }, [currentDialogueIndex, dialogues.length, isAutoPlaying]);

  const handleNext = () => {
    setIsAutoPlaying(false);
    if (currentDialogueIndex < dialogues.length - 1) {
      setCurrentDialogueIndex(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    setIsAutoPlaying(false);
    if (currentDialogueIndex > 0) {
      setCurrentDialogueIndex(prev => prev - 1);
    }
  };

  const handlePlayPause = () => {
    setIsAutoPlaying(!isAutoPlaying);
  };

  const getDialogueTypeColor = (type: string) => {
    switch (type) {
      case 'observation':
        return 'from-blue-500 to-blue-600';
      case 'concern':
        return 'from-yellow-500 to-amber-600';
      case 'correction':
        return 'from-red-500 to-rose-600';
      case 'insight':
        return 'from-purple-500 to-purple-600';
      case 'encouragement':
        return 'from-green-500 to-emerald-600';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  const getDialogueTypeIcon = (type: string) => {
    switch (type) {
      case 'observation':
        return '👀';
      case 'concern':
        return '⚠️';
      case 'correction':
        return '✓';
      case 'insight':
        return '💡';
      case 'encouragement':
        return '🌟';
      default:
        return '💬';
    }
  };

  return (
    <div className="space-y-8">
      {/* Story Narrative Header */}
      {result.story_narrative && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-3xl p-8 shadow-soft border border-primary-100"
        >
          <div className="flex items-start gap-4">
            <div className="text-4xl">📖</div>
            <div className="flex-1">
              <h3 className="text-2xl font-display font-bold text-primary-800 mb-3">
                Your Story Analysis
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                {result.story_narrative}
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Character Dialogue Section */}
      {dialogues.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative"
        >
          <div className="bg-white rounded-3xl shadow-card p-8 border-2 border-primary-100">
            {/* Progress Indicator */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600">
                  Insight {currentDialogueIndex + 1} of {dialogues.length}
                </span>
                <div className="flex items-center gap-2">
                  {dialogues.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setIsAutoPlaying(false);
                        setCurrentDialogueIndex(index);
                      }}
                      className={`h-2 rounded-full transition-all ${
                        index === currentDialogueIndex
                          ? 'w-8 bg-primary-500'
                          : index < currentDialogueIndex
                          ? 'w-2 bg-primary-300'
                          : 'w-2 bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Character and Dialogue */}
            <div className="flex flex-col md:flex-row items-start gap-8">
              {/* Character */}
              <motion.div
                key={currentDialogue?.character}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex-shrink-0"
              >
                <Character
                  character={currentDialogue?.character || 'owl'}
                  state="talking"
                  size={150}
                />
                <div className="text-center mt-2">
                  <p className="font-display font-bold text-lg text-gray-800">
                    {currentDialogue?.character === 'owl' ? 'Ollie' : 'Felix'}
                  </p>
                  <p className="text-sm text-gray-500">
                    {currentDialogue?.character === 'owl' ? 'The Wise Owl' : 'The Clever Fox'}
                  </p>
                </div>
              </motion.div>

              {/* Dialogue Bubble */}
              <div className="flex-1 space-y-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentDialogueIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="relative"
                  >
                    {/* Dialogue Type Badge */}
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-2xl">{getDialogueTypeIcon(currentDialogue?.type || '')}</span>
                      <span
                        className={`px-4 py-1 rounded-full text-white text-sm font-medium bg-gradient-to-r ${getDialogueTypeColor(
                          currentDialogue?.type || ''
                        )}`}
                      >
                        {currentDialogue?.type.charAt(0).toUpperCase() + currentDialogue?.type.slice(1)}
                      </span>
                    </div>

                    {/* Dialogue Text */}
                    <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-inner-glow border-2 border-gray-100">
                      <p className="text-lg text-gray-800 leading-relaxed">
                        {currentDialogue?.dialogue}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
              <button
                onClick={handlePrevious}
                disabled={currentDialogueIndex === 0}
                className="px-6 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium text-gray-700"
              >
                ← Previous
              </button>

              <button
                onClick={handlePlayPause}
                className="px-6 py-2 rounded-xl bg-primary-100 hover:bg-primary-200 transition-all font-medium text-primary-700"
              >
                {isAutoPlaying ? '⏸ Pause' : '▶ Play'}
              </button>

              <button
                onClick={handleNext}
                disabled={currentDialogueIndex === dialogues.length - 1}
                className="px-6 py-2 rounded-xl bg-primary-500 hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium text-white"
              >
                Next →
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Detected Biases Section */}
      {result.detected_biases && result.detected_biases.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-4"
        >
          <h3 className="text-2xl font-display font-bold text-gray-800 flex items-center gap-3">
            <span className="text-3xl">🔍</span>
            What We Found
          </h3>
          {result.detected_biases.map((bias, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-soft border-l-4 border-primary-500"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold">
                  {index + 1}
                </div>
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                      {bias.type}
                    </span>
                  </div>
                  <h4 className="font-display font-bold text-lg text-gray-800">
                    {bias.description}
                  </h4>
                  {bias.example_text && (
                    <div className="bg-gray-50 rounded-xl p-4 border-l-2 border-gray-300">
                      <p className="text-sm text-gray-600 mb-1 font-medium">Example:</p>
                      <p className="text-gray-700 italic">"{bias.example_text}"</p>
                    </div>
                  )}
                  <div className="bg-amber-50 rounded-xl p-4 border-l-2 border-amber-400">
                    <p className="text-sm text-amber-800 mb-1 font-medium">Why this matters:</p>
                    <p className="text-amber-900">{bias.why_problematic}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Tone Level Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-soft"
      >
        <h4 className="font-display font-bold text-lg text-gray-800 mb-4 flex items-center gap-2">
          <span className="text-2xl">📊</span>
          Bias Level
        </h4>
        <div className="flex items-center gap-4">
          <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(result.tone_level / 5) * 100}%` }}
              transition={{ duration: 1, delay: 0.7 }}
              className={`h-full bg-gradient-to-r ${
                result.tone_level <= 2
                  ? 'from-green-400 to-green-500'
                  : result.tone_level === 3
                  ? 'from-yellow-400 to-yellow-500'
                  : 'from-red-400 to-red-500'
              }`}
            />
          </div>
          <span className="font-bold text-2xl text-gray-700">{result.tone_level}/5</span>
        </div>
      </motion.div>

      {/* Suggested Balanced View */}
      {result.suggested_balanced_view && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-gradient-to-br from-accent-50 to-blue-50 rounded-2xl p-6 shadow-soft border border-accent-200"
        >
          <h4 className="font-display font-bold text-lg text-gray-800 mb-3 flex items-center gap-2">
            <span className="text-2xl">⚖️</span>
            Finding Balance
          </h4>
          <p className="text-gray-700 leading-relaxed">{result.suggested_balanced_view}</p>
        </motion.div>
      )}

      {/* Educational Note */}
      {result.educational_note && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 shadow-soft border border-green-200"
        >
          <div className="flex items-start gap-4">
            <span className="text-3xl">🌟</span>
            <div>
              <h4 className="font-display font-bold text-lg text-green-800 mb-2">
                Keep Learning!
              </h4>
              <p className="text-green-900 leading-relaxed">{result.educational_note}</p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
