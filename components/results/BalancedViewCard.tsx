import React from 'react';
import { Card } from '@/components/ui/Card';
import { motion } from 'framer-motion';

interface BalancedViewCardProps {
  suggestion: string;
  delay?: number;
}

export function BalancedViewCard({ suggestion, delay = 0 }: BalancedViewCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <Card variant="highlighted" className="space-y-3">
        <div className="flex items-center gap-3">
          <span className="text-3xl">💡</span>
          <h3 className="text-xl font-display font-semibold text-gray-800">
            Finding Balance
          </h3>
        </div>
        <p className="text-explanation text-gray-700 leading-relaxed">{suggestion}</p>
      </Card>
    </motion.div>
  );
}
