import React, { useState } from 'react';
import { Star, ShoppingCart, Plus, Eye } from 'lucide-react';
import { Product } from '../types';
import { Card, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';
import { ProductDetails } from './ProductDetails';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const [showDetails, setShowDetails] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <Card 
          className="group overflow-hidden border-none bg-transparent shadow-none cursor-pointer"
          onClick={() => setShowDetails(true)}
        >
          <CardContent className="p-0">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-muted">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              {product.isNew && (
                <Badge className="absolute left-3 top-3 bg-white text-black hover:bg-white/90">
                  New
                </Badge>
              )}
              <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 transition-all duration-300 group-hover:opacity-100">
                <Button
                  size="icon"
                  variant="secondary"
                  className="h-10 w-10 rounded-full shadow-lg"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowDetails(true);
                  }}
                >
                  <Eye className="h-5 w-5" />
                </Button>
                <Button
                  size="icon"
                  className="h-10 w-10 rounded-full shadow-lg"
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(product);
                  }}
                >
                  <Plus className="h-5 w-5" />
                </Button>
              </div>
            </div>
            <div className="mt-4 space-y-1">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{product.category}</p>
                <div className="flex items-center gap-1">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs font-medium">{product.rating}</span>
                </div>
              </div>
              <h3 className="font-semibold leading-none tracking-tight">{product.name}</h3>
              <p className="text-lg font-bold">${product.price.toFixed(2)}</p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
      <ProductDetails 
        product={product} 
        isOpen={showDetails} 
        onClose={() => setShowDetails(false)} 
      />
    </>
  );
};

