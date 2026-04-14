import React, { useState } from 'react';
import { ShoppingBag, User, Search, Menu } from 'lucide-react';
import { Button } from './ui/button';
import { useCart } from '../context/CartContext';
import { CartSheet } from './CartSheet';
import { SearchOverlay } from './SearchOverlay';
import { UserSheet } from './UserSheet';

export const Navbar: React.FC = () => {
  const { totalItems } = useCart();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-6 w-6" />
            </Button>
            <a href="/" className="text-2xl font-bold tracking-tighter">
              VOGUE<span className="text-primary">STORE</span>
            </a>
          </div>

          <div className="hidden items-center gap-8 md:flex">
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">New Arrivals</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Clothing</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Accessories</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Sale</a>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => setIsSearchOpen(true)}>
              <Search className="h-5 w-5" />
            </Button>
            <UserSheet>
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>
            </UserSheet>
            <CartSheet>
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingBag className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                    {totalItems}
                  </span>
                )}
              </Button>
            </CartSheet>
          </div>
        </div>
      </nav>
      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};

