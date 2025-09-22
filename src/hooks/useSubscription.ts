
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuthContext';
import { useToast } from './use-toast';

interface SubscriptionData {
  subscribed: boolean;
  subscription_tier?: string | null;
  subscription_end?: string | null;
}

export function useSubscription() {
  const { user, session } = useAuth();
  const { toast } = useToast();
  const [subscriptionData, setSubscriptionData] = useState<SubscriptionData>({
    subscribed: false,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);

  const checkSubscription = async () => {
    if (!user) {
      setSubscriptionData({ subscribed: false });
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      console.log("Checking subscription status...");
      
      const { data, error } = await supabase.functions.invoke('check-subscription', {
        headers: {
          Authorization: `Bearer ${session?.access_token}`,
        },
      });

      if (error) {
        console.error('Error checking subscription:', error);
        toast({
          title: 'Error',
          description: 'Could not check subscription status.',
          variant: 'destructive',
        });
        setIsLoading(false);
        return;
      }

      console.log("Subscription data received:", data);
      setSubscriptionData({
        subscribed: data.subscribed || false,
        subscription_tier: data.subscription_tier,
        subscription_end: data.subscription_end,
      });
    } catch (error) {
      console.error('Exception checking subscription:', error);
      toast({
        title: 'Error',
        description: 'Could not verify subscription status.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const initiateCheckout = async (priceId: string) => {
    if (!user) {
      toast({
        title: 'Authentication Required',
        description: 'Please sign in to continue with subscription.',
        variant: 'destructive',
      });
      return;
    }

    try {
      setIsProcessing(true);
      console.log("Initiating checkout with price ID:", priceId);
      
      const { data, error } = await supabase.functions.invoke('create-checkout', {
        body: {
          priceId,
          successUrl: '/payment-success',
          cancelUrl: '/pricing',
        },
        headers: {
          Authorization: `Bearer ${session?.access_token}`,
        },
      });

      if (error) {
        console.error('Error creating checkout:', error);
        toast({
          title: 'Error',
          description: 'Could not initiate checkout. Please try again.',
          variant: 'destructive',
        });
        return;
      }

      if (!data?.url) {
        console.error('No checkout URL returned');
        toast({
          title: 'Error',
          description: 'Could not create checkout session.',
          variant: 'destructive',
        });
        return;
      }

      console.log("Redirecting to checkout URL:", data.url);
      window.location.href = data.url;
    } catch (error) {
      console.error('Exception creating checkout:', error);
      toast({
        title: 'Error',
        description: 'Could not process your request.',
        variant: 'destructive',
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const openCustomerPortal = async () => {
    if (!user) {
      toast({
        title: 'Authentication Required',
        description: 'Please sign in to manage your subscription.',
        variant: 'destructive',
      });
      return;
    }

    try {
      setIsProcessing(true);
      console.log("Opening customer portal...");
      
      const { data, error } = await supabase.functions.invoke('customer-portal', {
        headers: {
          Authorization: `Bearer ${session?.access_token}`,
        },
      });

      if (error) {
        console.error('Error opening customer portal:', error);
        toast({
          title: 'Error',
          description: 'Could not open customer portal.',
          variant: 'destructive',
        });
        return;
      }

      if (!data?.url) {
        console.error('No portal URL returned');
        toast({
          title: 'Error',
          description: 'Could not create portal session.',
          variant: 'destructive',
        });
        return;
      }

      console.log("Redirecting to customer portal URL:", data.url);
      window.location.href = data.url;
    } catch (error) {
      console.error('Exception opening customer portal:', error);
      toast({
        title: 'Error',
        description: 'Could not process your request.',
        variant: 'destructive',
      });
    } finally {
      setIsProcessing(false);
    }
  };

  useEffect(() => {
    if (user) {
      console.log("User detected, checking subscription status");
      checkSubscription();
    } else {
      console.log("No user, setting subscription status to false");
      setSubscriptionData({ subscribed: false });
      setIsLoading(false);
    }
  }, [user]);

  return {
    isSubscribed: subscriptionData.subscribed,
    subscriptionTier: subscriptionData.subscription_tier,
    subscriptionEnd: subscriptionData.subscription_end,
    isLoading,
    isProcessing,
    checkSubscription,
    initiateCheckout,
    openCustomerPortal,
  };
}
