import React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { useSound } from './SoundEffect';

interface CourseCardProps {
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  color: 'blue' | 'yellow' | 'red' | 'green';
  delay?: number;
}

export const CourseCard: React.FC<CourseCardProps> = ({ title, subtitle, description, icon, color, delay = 0 }) => {
  const { playHoverSound, playClickSound } = useSound();

  const colorClasses = {
    blue: 'border-blue-600 bg-blue-50/10 hover:bg-blue-600/20 text-blue-400',
    yellow: 'border-yellow-400 bg-yellow-50/10 hover:bg-yellow-400/20 text-yellow-400',
    red: 'border-red-600 bg-red-50/10 hover:bg-red-600/20 text-red-400',
    green: 'border-green-600 bg-green-50/10 hover:bg-green-600/20 text-green-400',
  };

  const iconBgClasses = {
    blue: 'bg-blue-600/20 text-blue-400',
    yellow: 'bg-yellow-400/20 text-yellow-400',
    red: 'bg-red-600/20 text-red-400',
    green: 'bg-green-600/20 text-green-400',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      whileHover={{ scale: 1.05, y: -10 }}
      onMouseEnter={playHoverSound}
      onClick={playClickSound}
      className={cn(
        "relative p-8 rounded-3xl border-2 backdrop-blur-xl transition-all duration-300 cursor-pointer group",
        colorClasses[color]
      )}
    >
      <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110", iconBgClasses[color])}>
        {icon}
      </div>
      <h3 className="text-2xl font-black mb-2 text-white">{title}</h3>
      <h4 className="text-sm font-bold uppercase tracking-widest mb-4 opacity-80">{subtitle}</h4>
      <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
      
      {/* Decorative corner */}
      <div className={cn("absolute top-0 right-0 w-12 h-12 rounded-tr-3xl rounded-bl-3xl opacity-20", iconBgClasses[color])} />
    </motion.div>
  );
};
