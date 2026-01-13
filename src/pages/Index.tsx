import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/landing/HeroSection';
import FeaturedProducts from '@/components/landing/FeaturedProducts';
import QuizCTACard from '@/components/landing/QuizCTACard';
import QuizContainer from '@/components/quiz/QuizContainer';

const Index = () => {
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  const handleStartQuiz = () => {
    setIsQuizOpen(true);
  };

  const handleCloseQuiz = () => {
    setIsQuizOpen(false);
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {isQuizOpen ? (
          <motion.div
            key="quiz"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <QuizContainer onClose={handleCloseQuiz} />
          </motion.div>
        ) : (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Header onStartQuiz={handleStartQuiz} />
            
            <main>
              <HeroSection onStartQuiz={handleStartQuiz} />
              
              <FeaturedProducts />
              
              {/* Quiz CTA Section */}
              <section className="py-20 px-4 bg-background">
                <div className="max-w-4xl mx-auto">
                  <QuizCTACard onStartQuiz={handleStartQuiz} />
                </div>
              </section>
              
              {/* How it works */}
              <section className="py-20 px-4 bg-secondary">
                <div className="max-w-5xl mx-auto">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                  >
                    <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-4">
                      How It Works
                    </h2>
                    <p className="text-lg text-muted-foreground font-sans">
                      Three simple steps to your perfect jewelry match
                    </p>
                  </motion.div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                      {
                        step: '01',
                        title: 'Take the Quiz',
                        description: 'Answer 6 simple questions about your style, occasion, and preferences',
                      },
                      {
                        step: '02',
                        title: 'Get Matched',
                        description: 'Our algorithm finds pieces that perfectly match your unique taste',
                      },
                      {
                        step: '03',
                        title: 'Shop with Confidence',
                        description: 'Browse personalized recommendations and make your choice',
                      },
                    ].map((item, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.15 }}
                        className="text-center"
                      >
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
                          <span className="font-serif text-2xl text-primary">{item.step}</span>
                        </div>
                        <h3 className="font-serif text-xl text-foreground mb-3">{item.title}</h3>
                        <p className="text-muted-foreground font-sans">{item.description}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>
            </main>
            
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Index;
