import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { HelpCircle, ChevronRight, Clock } from 'lucide-react';

interface QuizCTACardProps {
  onStartQuiz: () => void;
}

const QuizCTACard = ({ onStartQuiz }: QuizCTACardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-rose-gold-light via-champagne to-secondary rounded-3xl p-8 md:p-12 shadow-elevated relative overflow-hidden"
    >
      {/* Decorative circles */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-2xl" />
      <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-gold/10 rounded-full blur-xl" />
      
      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', delay: 0.2 }}
          className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6"
        >
          <HelpCircle className="w-8 h-8 text-primary" />
        </motion.div>
        
        <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">
          Not Sure What to Buy?
        </h2>
        
        <p className="text-lg text-muted-foreground font-sans mb-8 max-w-lg mx-auto">
          Let our virtual jewelry consultant guide you to the perfect piece. 
          Answer a few questions and get personalized recommendations.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            onClick={onStartQuiz}
            className="group text-lg px-8 py-6 rounded-full shadow-glow"
          >
            Start the Quiz
            <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span className="text-sm font-sans">60 seconds • 6 questions</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default QuizCTACard;
