import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Menu, Search, User, ShoppingBag } from 'lucide-react';

interface HeaderProps {
  onStartQuiz: () => void;
}

const Header = ({ onStartQuiz }: HeaderProps) => {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <a href="/" className="font-serif text-2xl text-foreground tracking-wide">
              Zoya
            </a>
            
            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-6">
              {['Rings', 'Necklaces', 'Earrings', 'Bracelets'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-sm font-sans text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={onStartQuiz}
              className="hidden md:flex text-primary font-sans"
            >
              Take the Quiz
            </Button>
            
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Search className="w-5 h-5" />
            </Button>
            
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <User className="w-5 h-5" />
            </Button>
            
            <Button variant="ghost" size="icon">
              <ShoppingBag className="w-5 h-5" />
            </Button>
            
            <Button variant="ghost" size="icon" className="lg:hidden">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
