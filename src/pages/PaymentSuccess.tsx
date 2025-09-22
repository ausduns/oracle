
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSubscription } from '@/hooks/useSubscription';
import { Button } from '@/components/ui/button';
import { Loader2, Check } from 'lucide-react';

const PaymentSuccess = () => {
  const { checkSubscription, isLoading } = useSubscription();
  
  useEffect(() => {
    // Check subscription status on component mount to refresh after payment
    checkSubscription();
  }, []);
  
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto text-center">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-12">
            <Loader2 className="h-12 w-12 animate-spin text-accent mb-4" />
            <p className="text-muted-foreground">Updating your subscription status...</p>
          </div>
        ) : (
          <>
            <div className="h-20 w-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <Check className="h-12 w-12 text-green-600" />
            </div>
            
            <h1 className="text-4xl font-serif mb-6">Payment Successful!</h1>
            
            <p className="text-xl text-muted-foreground mb-8">
              Thank you for subscribing to I Ching Oracle Premium. Your subscription has been activated 
              and you now have access to all premium features.
            </p>
            
            <div className="space-y-6 mb-12">
              <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
                <h3 className="font-medium mb-2">What's Next?</h3>
                <p className="text-muted-foreground">
                  Explore our premium features including saved readings, the community forum, 
                  advanced filtering, and much more!
                </p>
              </div>
              
              <div className="bg-secondary rounded-lg p-4">
                <h3 className="font-medium mb-2">Need Help?</h3>
                <p className="text-muted-foreground">
                  If you have any questions about your subscription or need assistance, 
                  please reach out to our support team.
                </p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                className="bg-accent hover:bg-accent/90 text-white"
                asChild
              >
                <Link to="/my-readings">View My Readings</Link>
              </Button>
              
              <Button
                variant="outline"
                asChild
              >
                <Link to="/forum">Visit Community Forum</Link>
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default PaymentSuccess;
