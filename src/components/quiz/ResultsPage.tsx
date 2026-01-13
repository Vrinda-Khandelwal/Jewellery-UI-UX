import { motion } from 'framer-motion';
import { Product, QuizAnswers } from '@/types/quiz';
import ProductCard from './ProductCard';
import { Button } from '@/components/ui/button';
import { Mail, MessageCircle, RefreshCw, Calendar } from 'lucide-react';

interface ResultsPageProps {
  answers: QuizAnswers;
  products: Product[];
  onRetakeQuiz: () => void;
}

const ResultsPage = ({ products, onRetakeQuiz }: ResultsPageProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-background"
    >
      {/* Header */}
      <div className="bg-gradient-to-b from-rose-gold-light to-background py-12 md:py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6"
          >
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="font-sans text-sm font-medium">Your matches are ready</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl font-serif text-foreground mb-4"
          >
            We Found Your Perfect Pieces
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-lg text-muted-foreground font-sans max-w-2xl mx-auto"
          >
            Based on your preferences, here are our top recommendations handpicked just for you
          </motion.p>
        </div>
      </div>

      {/* Products grid */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {products.slice(0, 5).map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>

      {/* Actions section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="max-w-4xl mx-auto px-4 py-12"
      >
        <div className="bg-card rounded-2xl shadow-card p-8 md:p-12">
          <h2 className="font-serif text-2xl md:text-3xl text-foreground text-center mb-3">
            Need More Help?
          </h2>
          <p className="text-muted-foreground text-center font-sans mb-8 max-w-xl mx-auto">
            Our jewelry consultants are here to guide you through your purchase
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button variant="outline" className="h-auto py-4 flex-col gap-2">
              <Calendar className="w-5 h-5" />
              <span className="font-sans">Book Consultation</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex-col gap-2">
              <Mail className="w-5 h-5" />
              <span className="font-sans">Email Results</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex-col gap-2">
              <MessageCircle className="w-5 h-5" />
              <span className="font-sans">WhatsApp</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex-col gap-2" onClick={onRetakeQuiz}>
              <RefreshCw className="w-5 h-5" />
              <span className="font-sans">Retake Quiz</span>
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Trust badges */}
      <div className="bg-secondary py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: '💎', label: 'Certified Diamonds' },
              { icon: '🔒', label: 'Secure Checkout' },
              { icon: '📦', label: 'Free Shipping' },
              { icon: '↩️', label: '30-Day Returns' },
            ].map((badge, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + i * 0.1 }}
                className="flex flex-col items-center"
              >
                <span className="text-3xl mb-2">{badge.icon}</span>
                <span className="text-sm font-sans text-muted-foreground">{badge.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ResultsPage;
