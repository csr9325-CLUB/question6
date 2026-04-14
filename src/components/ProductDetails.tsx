import React from 'react';
import { Product } from '../types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from './ui/dialog';
import { Button } from './ui/button';
import { Star, ShoppingCart, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Badge } from './ui/badge';

interface ProductDetailsProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({ product, isOpen, onClose }) => {
  const { addToCart } = useCart();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl overflow-hidden p-0 sm:rounded-3xl">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden bg-muted md:aspect-auto">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-col p-6 md:p-10">
            <div className="flex-1 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="rounded-full uppercase tracking-widest text-[10px]">
                    {product.category}
                  </Badge>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-bold">{product.rating}</span>
                    <span className="text-xs text-muted-foreground">({product.reviews} reviews)</span>
                  </div>
                </div>
                <DialogTitle className="text-3xl font-bold tracking-tight md:text-4xl">{product.name}</DialogTitle>
                <p className="text-2xl font-bold text-primary">${product.price.toFixed(2)}</p>
              </div>

              <DialogDescription className="text-base leading-relaxed text-muted-foreground">
                {product.description}
              </DialogDescription>

              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-3 text-sm">
                  <Truck className="h-5 w-5 text-muted-foreground" />
                  <span>Free shipping on orders over $150</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <RotateCcw className="h-5 w-5 text-muted-foreground" />
                  <span>30-day easy returns</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <ShieldCheck className="h-5 w-5 text-muted-foreground" />
                  <span>2-year warranty included</span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex gap-4">
              <Button 
                size="lg" 
                className="h-14 flex-1 text-base font-bold"
                onClick={() => {
                  addToCart(product);
                  onClose();
                }}
              >
                <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
