
import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuthContext';
import { supabase } from '@/integrations/supabase/client';
import AuthModal from './AuthModal';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

interface PremiumGuardProps {
  children: React.ReactNode;
}

const PremiumGuard = ({ children }: PremiumGuardProps) => {
  const { user } = useAuth();
  const [isSubscribed, setIsSubscribed] = useState<boolean | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkSubscriptionStatus = async () => {
      if (!user) {
        setIsLoading(false);
        setIsSubscribed(false);
        return;
      }

      try {
        // Check user's subscription status from Supabase
        const { data, error } = await supabase
          .from('subscribers')
          .select('subscribed')
          .eq('user_id', user.id)
          .single();

        if (error) {
          console.error("Error fetching subscription status:", error);
          setIsSubscribed(false);
        } else {
          setIsSubscribed(data?.subscribed || false);
        }
      } catch (error) {
        console.error("Error checking subscription:", error);
        setIsSubscribed(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkSubscriptionStatus();
  }, [user]);

  if (isLoading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-accent" />
      </div>
    );
  }

  // If the user is subscribed, show the protected content
  if (isSubscribed) {
    return <>{children}</>;
  }

  // If the user is logged in but not subscribed, show upgrade prompt
  if (user && !isSubscribed) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-2xl font-serif mb-4">Premium Feature</h2>
        <p className="text-muted-foreground mb-6 max-w-lg">
          This feature is available exclusively to our premium members. 
          Upgrade your account to access this and many other premium features.
        </p>
        <Button 
          className="bg-accent hover:bg-accent/90 text-white"
          onClick={() => window.location.href = '/pricing'}
        >
          Upgrade Now
        </Button>
      </div>
    );
  }

  // If the user is not logged in, show login prompt
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center p-6 text-center">
      <h2 className="text-2xl font-serif mb-4">Login Required</h2>
      <p className="text-muted-foreground mb-6 max-w-lg">
        Please sign in or create an account to access this premium feature.
      </p>
      <Button 
        className="bg-accent hover:bg-accent/90 text-white"
        onClick={() => setIsAuthModalOpen(true)}
      >
        Sign In
      </Button>
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </div>
  );
};

export default PremiumGuard;
