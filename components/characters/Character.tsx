'use client';

import React from 'react';
import { CharacterProps } from '@/types/character';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';

const Lottie = dynamic(() => import('lottie-react'), { ssr: false });

// Import Lottie animations
import owlAnimation from '@/public/animations/owl-character.json';
import foxAnimation from '@/public/animations/fox-character.json';

const characterAnimations = {
  owl: owlAnimation,
  fox: foxAnimation,
};

export function Character({ character, state, size = 200 }: CharacterProps) {
  const animationData = characterAnimations[character];

  return (
    <motion.div
      className="flex items-center justify-center"
      style={{ width: size, height: size }}
      animate={{
        scale: state === 'talking' ? [1, 1.05, 1] : 1,
        y: state === 'thinking' ? [0, -10, 0] : 0,
      }}
      transition={{
        duration: state === 'thinking' ? 1.5 : 0.8,
        repeat: state === 'idle' ? 0 : Infinity,
        repeatType: 'loop',
      }}
    >
      <Lottie
        animationData={animationData}
        loop={true}
        style={{ width: size, height: size }}
        className="pointer-events-none"
      />
    </motion.div>
  );
}

/*
  To use real Lottie animations:

  1. Download from LottieFiles.com:
     - Search for "cute owl character", "fox mascot"
     - Download idle, thinking, and talking animations

  2. Place JSON files in public/animations/

  3. Update this component:

  import Lottie from 'lottie-react';
  import owlIdle from '@/public/animations/owl-idle.json';
  import owlThinking from '@/public/animations/owl-thinking.json';
  import owlTalking from '@/public/animations/owl-talking.json';
  import foxIdle from '@/public/animations/fox-idle.json';
  import foxThinking from '@/public/animations/fox-thinking.json';
  import foxTalking from '@/public/animations/fox-talking.json';

  const animations = {
    owl: { idle: owlIdle, thinking: owlThinking, talking: owlTalking },
    fox: { idle: foxIdle, thinking: foxThinking, talking: foxTalking },
  };

  const animationData = animations[character][state];

  return (
    <Lottie
      animationData={animationData}
      loop={true}
      style={{ width: size, height: size }}
    />
  );
*/
