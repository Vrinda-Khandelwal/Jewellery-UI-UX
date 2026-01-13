import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QuizAnswers } from '@/types/quiz';
import { quizQuestions } from '@/data/quizQuestions';
import { products } from '@/data/products';
import ProgressBar from './ProgressBar';
import QuestionCard from './QuestionCard';
import LoadingState from './LoadingState';
import ResultsPage from './ResultsPage';
import { Button } from '@/components/ui/button';
import { ArrowLeft, X } from 'lucide-react';

type QuizPhase = 'quiz' | 'loading' | 'results';

interface QuizContainerProps {
  onClose: () => void;
}

const QuizContainer = ({ onClose }: QuizContainerProps) => {
  const [phase, setPhase] = useState<QuizPhase>('quiz');
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});

  const currentQuestion = quizQuestions[currentStep];
  const isLastQuestion = currentStep === quizQuestions.length - 1;

  const handleSelect = useCallback((value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: value,
    }));

    // Auto-advance after selection with delay
    setTimeout(() => {
      if (isLastQuestion) {
        setPhase('loading');
      } else {
        setCurrentStep((prev) => prev + 1);
      }
    }, 300);
  }, [currentQuestion.id, isLastQuestion]);

  const handleSkip = useCallback(() => {
    if (isLastQuestion) {
      setPhase('loading');
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  }, [isLastQuestion]);

  const handleBack = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  }, [currentStep]);

  const handleLoadingComplete = useCallback(() => {
    setPhase('results');
  }, []);

  const handleRetakeQuiz = useCallback(() => {
    setPhase('quiz');
    setCurrentStep(0);
    setAnswers({});
  }, []);

  if (phase === 'results') {
    return (
      <ResultsPage
        answers={answers}
        products={products}
        onRetakeQuiz={handleRetakeQuiz}
      />
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-background flex flex-col"
    >
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              {currentStep > 0 && phase === 'quiz' && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleBack}
                  className="rounded-full"
                >
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              )}
              <span className="font-serif text-lg text-foreground">Find Your Perfect Piece</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="rounded-full"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
          {phase === 'quiz' && (
            <ProgressBar currentStep={currentStep} totalSteps={quizQuestions.length} />
          )}
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 flex items-center justify-center py-8 md:py-12">
        <AnimatePresence mode="wait">
          {phase === 'quiz' && (
            <QuestionCard
              key={currentStep}
              question={currentQuestion}
              selectedValue={answers[currentQuestion.id]}
              onSelect={handleSelect}
              onSkip={currentQuestion.skippable ? handleSkip : undefined}
            />
          )}
          {phase === 'loading' && (
            <LoadingState onComplete={handleLoadingComplete} />
          )}
        </AnimatePresence>
      </main>
    </motion.div>
  );
};

export default QuizContainer;
