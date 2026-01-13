import { motion } from 'framer-motion';
import { QuizQuestion } from '@/types/quiz';

interface QuestionCardProps {
  question: QuizQuestion;
  selectedValue?: string;
  onSelect: (value: string) => void;
  onSkip?: () => void;
}

const QuestionCard = ({ question, selectedValue, onSelect, onSkip }: QuestionCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="w-full max-w-2xl mx-auto px-4"
    >
      <div className="text-center mb-10">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl font-serif text-foreground mb-3"
        >
          {question.title}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground font-sans"
        >
          {question.subtitle}
        </motion.p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {question.options.map((option, index) => (
          <motion.button
            key={option.value}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            onClick={() => onSelect(option.value)}
            className={`group relative p-5 rounded-xl border-2 transition-all duration-300 text-left
              ${
                selectedValue === option.value
                  ? 'border-primary bg-rose-gold-light shadow-glow'
                  : 'border-border bg-card hover:border-primary/50 hover:shadow-card'
              }
            `}
          >
            <div className="flex items-start gap-4">
              {option.icon && (
                <span className="text-2xl flex-shrink-0">{option.icon}</span>
              )}
              <div className="flex-1 min-w-0">
                <h3 className="font-sans font-medium text-foreground text-lg mb-1">
                  {option.label}
                </h3>
                {option.description && (
                  <p className="text-sm text-muted-foreground font-sans">
                    {option.description}
                  </p>
                )}
              </div>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all
                  ${
                    selectedValue === option.value
                      ? 'border-primary bg-primary'
                      : 'border-border group-hover:border-primary/50'
                  }
                `}
              >
                {selectedValue === option.value && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-2 h-2 bg-primary-foreground rounded-full"
                  />
                )}
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {question.skippable && onSkip && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-6"
        >
          <button
            onClick={onSkip}
            className="text-muted-foreground hover:text-foreground font-sans text-sm underline underline-offset-4 transition-colors"
          >
            Skip this question
          </button>
        </motion.div>
      )}
    </motion.div>
  );
};

export default QuestionCard;
