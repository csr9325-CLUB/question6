import React, { useState, useEffect } from 'react';
import { User, Settings, LogOut, Package, CreditCard, MapPin } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './ui/sheet';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Separator } from './ui/separator';
import { UserProfile } from '../types';

export const UserSheet: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('vogue_user');
    return saved ? JSON.parse(saved) : {
      uid: 'guest',
      email: 'guest@example.com',
      displayName: 'Guest User',
    };
  });

  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    localStorage.setItem('vogue_user', JSON.stringify(profile));
  }, [profile]);

  return (
    <Sheet>
      <SheetTrigger asChild>
        {children}
      </SheetTrigger>
      <SheetContent className="flex w-full flex-col sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Account
          </SheetTitle>
        </SheetHeader>
        
        <div className="mt-8 flex flex-col items-center space-y-4">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <User className="h-12 w-12" />
          </div>
          <div className="text-center">
            <h3 className="text-xl font-bold">{profile.displayName}</h3>
            <p className="text-sm text-muted-foreground">{profile.email}</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => setIsEditing(!isEditing)}>
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </Button>
        </div>

        <Separator className="my-8" />

        {isEditing ? (
          <div className="space-y-4 px-1">
            <div className="space-y-2">
              <label className="text-sm font-medium">Display Name</label>
              <Input 
                value={profile.displayName} 
                onChange={(e) => setProfile({ ...profile, displayName: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <Input 
                value={profile.email} 
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              />
            </div>
            <Button className="w-full" onClick={() => setIsEditing(false)}>Save Changes</Button>
          </div>
        ) : (
          <div className="space-y-2">
            <Button variant="ghost" className="w-full justify-start gap-3 h-12">
              <Package className="h-5 w-5" /> My Orders
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3 h-12">
              <MapPin className="h-5 w-5" /> Shipping Addresses
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3 h-12">
              <CreditCard className="h-5 w-5" /> Payment Methods
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3 h-12">
              <Settings className="h-5 w-5" /> Settings
            </Button>
            <Separator className="my-4" />
            <Button variant="ghost" className="w-full justify-start gap-3 h-12 text-destructive hover:text-destructive">
              <LogOut className="h-5 w-5" /> Sign Out
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};
