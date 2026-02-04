'use client';

import React, { useState } from 'react';
import { Character } from './Character';
import { DialogueBubble } from '@/components/ui/DialogueBubble';
import { CharacterName } from '@/types/character';

interface CharacterDialogueProps {
  character?: CharacterName;
  text: string;
  isTyping?: boolean;
  showCharacter?: boolean;
}

export function CharacterDialogue({
  character = 'owl',
  text,
  isTyping = false,
  showCharacter = true,
}: CharacterDialogueProps) {
  const [characterState, setCharacterState] = useState<'idle' | 'thinking' | 'talking'>(
    isTyping ? 'talking' : 'idle'
  );

  const handleTypingComplete = () => {
    setCharacterState('idle');
  };

  return (
    <div className="flex items-start gap-6 max-w-4xl mx-auto">
      {showCharacter && (
        <div className="flex-shrink-0">
          <Character character={character} state={characterState} size={150} />
        </div>
      )}

      <div className="flex-1">
        <DialogueBubble
          text={text}
          isTyping={isTyping}
          onTypingComplete={handleTypingComplete}
        />
      </div>
    </div>
  );
}
