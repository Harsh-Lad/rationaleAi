// Character animation types

export type CharacterName = 'owl' | 'fox';

export type CharacterState = 'idle' | 'thinking' | 'talking';

export interface CharacterProps {
  character: CharacterName;
  state: CharacterState;
  size?: number;
}

export interface DialogueMessage {
  text: string;
  character: CharacterName;
  isTyping?: boolean;
}
