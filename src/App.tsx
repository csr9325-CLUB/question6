import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { ProductCard } from './components/ProductCard';
import { CATEGORIES, MOCK_PRODUCTS } from './constants';
import { CartProvider } from './context/CartContext';
import { Button } from './components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts =
    activeCategory === 'All'
      ? MOCK_PRODUCTS
      : MOCK_PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <CartProvider>
      <Layout>
        <section className="relative h-[80vh] w-full overflow-hidden bg-black">
          <div className="absolute inset-0 opacity-60">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1920&q=80"
              alt="Hero"
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="container relative mx-auto flex h-full flex-col justify-center px-4 pt-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl space-y-6"
            >
              <div className="flex items-center gap-2 text-primary">
                <Sparkles className="h-5 w-5 fill-primary" />
                <span className="text-sm font-bold uppercase tracking-[0.3em]">
                  New Collection 2026
                </span>
              </div>
              <h1 className="text-5xl font-bold tracking-tighter text-white sm:text-7xl md:text-8xl">
                ELEVATE YOUR <br />
                <span className="text-primary italic">STYLE</span>
              </h1>
              <p className="text-lg text-gray-300 md:text-xl">
                Discover the latest trends in high-end fashion.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="h-14 px-8 text-base font-bold">
                  Shop Now <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-14 border-white px-8 text-base font-bold text-white hover:bg-white hover:text-black"
                >
                  View Lookbook
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-20">
          <div className="mb-12 flex flex-col items-center justify-between gap-8 md:flex-row">
            <div className="space-y-1 text-center md:text-left">
              <h2 className="text-3xl font-bold tracking-tight">
                Our Collection
              </h2>
              <p className="text-muted-foreground">
                Browse premium products.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {CATEGORIES.map(category => (
                <Button
                  key={category}
                  variant={activeCategory === category ? 'default' : 'outline'}
                  onClick={() => setActiveCategory(category)}
                  className="rounded-full px-6"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="bg-muted/30 py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
              <div className="text-center space-y-4">
                <h3 className="text-xl font-bold">Premium Quality</h3>
              </div>
              <div className="text-center space-y-4">
                <h3 className="text-xl font-bold">Fast Delivery</h3>
              </div>
              <div className="text-center space-y-4">
                <h3 className="text-xl font-bold">Secure Checkout</h3>
                <p className="text-sm">
                  Secure payments.
                </p>
              </div>
            </div>
          </div>
        </section>

        <div style={{ display: "none" }}>
          {`DOIS{SkFNQUxJ}`}
        </div>

        <div style={{ display: "none" }}>
          {`DOIS{V1JPTkc=}`}
        </div>

      </Layout>

      <Toaster position="top-center" />
    </CartProvider>
  );
}