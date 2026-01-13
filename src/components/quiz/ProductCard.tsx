import { motion } from 'framer-motion';
import { Product } from '@/types/quiz';
import { Button } from '@/components/ui/button';

interface ProductCardProps {
  product: Product;
  index: number;
}

const ProductCard = ({ product, index }: ProductCardProps) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'IND',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-500"
    >
      {/* Image container */}
      <div className="relative aspect-square overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        
        {/* Match badge */}
        <div className="absolute top-4 left-4">
          <div className="bg-primary/90 backdrop-blur-sm text-primary-foreground px-3 py-1.5 rounded-full text-sm font-sans font-medium">
            {product.matchScore}% match
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="text-xs font-sans text-muted-foreground bg-secondary px-2 py-1 rounded-full">
            {product.metal}
          </span>
          <span className="text-xs font-sans text-muted-foreground bg-secondary px-2 py-1 rounded-full">
            {product.gemstone}
          </span>
          <span className="text-xs font-sans text-muted-foreground bg-secondary px-2 py-1 rounded-full">
            {product.style}
          </span>
        </div>

        {/* Name and price */}
        <h3 className="font-serif text-xl text-foreground mb-1">
          {product.name}
        </h3>
        <p className="text-2xl font-serif text-primary font-medium mb-4">
          {formatPrice(product.price)}
        </p>

        {/* Match reason */}
        <div className="bg-rose-gold-light rounded-lg p-4 mb-5">
          <p className="text-sm font-sans text-foreground/80 italic">
            "{product.matchReason}"
          </p>
        </div>

        {/* CTAs */}
        <div className="flex gap-3">
          <Button className="flex-1" variant="default">
            View Details
          </Button>
          <Button variant="outline" className="flex-1">
            Customize
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
