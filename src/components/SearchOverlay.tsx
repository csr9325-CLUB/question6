import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { MOCK_PRODUCTS } from '../constants';
import { motion, AnimatePresence } from 'motion/react';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');

  const results = query.length > 2 
    ? MOCK_PRODUCTS.filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-sm"
        >
          <div className="container mx-auto px-4 pt-20">
            <div className="flex items-center justify-between gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 h-6 w-6 -translate-y-1/2 text-muted-foreground" />
                <Input
                  autoFocus
                  placeholder="Search for products, categories..."
                  className="h-16 pl-14 text-2xl border-none bg-transparent focus-visible:ring-0"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <Button variant="ghost" size="icon" className="h-12 w-12" onClick={onClose}>
                <X className="h-8 w-8" />
              </Button>
            </div>

            <div className="mt-12">
              {results.length > 0 ? (
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {results.map((product) => (
                    <a
                      key={product.id}
                      href="#"
                      className="flex items-center gap-4 p-4 rounded-2xl hover:bg-muted transition-colors"
                      onClick={(e) => {
                        e.preventDefault();
                        // Navigate to product or open details
                        onClose();
                      }}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-20 w-20 rounded-lg object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <h4 className="font-bold">{product.name}</h4>
                        <p className="text-sm text-muted-foreground">{product.category}</p>
                        <p className="font-bold text-primary">${product.price.toFixed(2)}</p>
                      </div>
                    </a>
                  ))}
                </div>
              ) : query.length > 2 ? (
                <div className="text-center py-20">
                  <p className="text-xl text-muted-foreground">No results found for "{query}"</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Popular Searches</p>
                  <div className="flex flex-wrap gap-2">
                    {['Silk Dress', 'Leather Bag', 'Boots', 'Sweater'].map((term) => (
                      <Button
                        key={term}
                        variant="outline"
                        className="rounded-full"
                        onClick={() => setQuery(term)}
                      >
                        {term}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
