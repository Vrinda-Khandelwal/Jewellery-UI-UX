import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface LoadingStateProps {
  onComplete: () => void;
}

const loadingMessages = [
  'Analyzing your preferences...',
  'Curating your perfect matches...',
  'Finding your sparkle...',
];

const LoadingState = ({ onComplete }: LoadingStateProps) => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const messageInterval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 1200);

    const completeTimer = setTimeout(() => {
      onComplete();
    }, 3600);

    return () => {
      clearInterval(messageInterval);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-[60vh] flex flex-col items-center justify-center px-4"
    >
      {/* Animated Diamond/Ring */}
      <motion.div
        className="relative w-32 h-32 mb-12"
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
      >
        {/* Outer ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-primary/20"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        
        {/* Middle ring */}
        <motion.div
          className="absolute inset-4 rounded-full border-2 border-primary/40"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
        />
        
        {/* Center diamond */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-rose-gold rotate-45 rounded-sm shadow-glow" />
        </motion.div>

        {/* Sparkles */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gold rounded-full"
            style={{
              top: '50%',
              left: '50%',
            }}
            animate={{
              x: [0, Math.cos((i * Math.PI) / 2) * 50],
              y: [0, Math.sin((i * Math.PI) / 2) * 50],
              opacity: [0, 1, 0],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.3,
              ease: 'easeOut',
            }}
          />
        ))}
      </motion.div>

      {/* Loading message */}
      <motion.p
        key={messageIndex}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="text-xl font-serif text-foreground text-center"
      >
        {loadingMessages[messageIndex]}
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-muted-foreground font-sans text-sm mt-4"
      >
        This won't take long
      </motion.p>
    </motion.div>
  );
};

export default LoadingState;
