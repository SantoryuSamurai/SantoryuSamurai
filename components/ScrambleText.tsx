'use client';

import React from 'react';
import { useScrambleEffect } from '../hooks/useScrambleEffect';

interface ScrambleTextProps {
  children: React.ReactNode;
  className?: string;
}

export const ScrambleText: React.FC<ScrambleTextProps> = ({ children, className = '' }) => {
  useScrambleEffect();

  return <span className={`scramble-effect ${className}`}>{children}</span>;
};

export default ScrambleText;
