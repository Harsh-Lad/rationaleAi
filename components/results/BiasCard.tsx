import React from 'react';
import { Card } from '@/components/ui/Card';
import { motion } from 'framer-motion';

interface BiasCardProps {
  title: string;
  content: string;
  icon?: string;
  delay?: number;
}

export function BiasCard({ title, content, icon = '📋', delay = 0 }: BiasCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <Card className="space-y-3">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{icon}</span>
          <h3 className="text-xl font-display font-semibold text-gray-800">{title}</h3>
        </div>
        <p className="text-explanation text-gray-600 leading-relaxed">{content}</p>
      </Card>
    </motion.div>
  );
}
