import React from 'react';
import { Check, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import Footer from '@/components/layout/Footer';
import { useAuth } from '@/hooks/useAuthContext';
import { useSubscription } from '@/hooks/useSubscription';
import AuthModal from '@/components/auth/AuthModal';

const Pricing = () => {
  const { user } = useAuth();
  const { isSubscribed, subscriptionTier, isLoading, isProcessing, initiateCheckout, openCustomerPortal } = useSubscription();
  const [showAuthModal, setShowAuthModal] = React.useState(false);
  
  const features = [
    "Save and review past readings",
    "Notes and tagging system",
    "Advanced filtering and search",
    "CSV export",
    "Access to community forum",
    "Ad-free experience",
    "Reusable questions library"
  ];
  
  const handleSubscribe = async () => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    
    // Using a test price ID that should work with Stripe test mode
    await initiateCheckout('price_1OvC8ZJjm0szehbA8BrGk1pY');
  };
  
  return (
    <>
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-serif mb-4">
            Choose Your <span className="text-accent">Plan</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Unlock the full potential of I Ching Oracle with our premium subscription.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free Plan */}
          <Card className={`border-2 ${!isSubscribed ? 'border-accent' : 'border-border'}`}>
            <CardHeader>
              <CardTitle className="text-2xl font-serif">Free Plan</CardTitle>
              <CardDescription>Explore the basics of I Ching</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">$0</span>
                <span className="text-muted-foreground">/month</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2">
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-green-500 mr-2" />
                  <span>Unlimited I Ching consultations</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-green-500 mr-2" />
                  <span>Access to hexagram library</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-green-500 mr-2" />
                  <span>Chinese Zodiac calculator</span>
                </li>
              </ul>
            </CardContent>
            <CardFooter>
              {!isSubscribed && (
                <span className="w-full py-2 text-center text-accent font-medium border border-accent rounded-md">
                  Current Plan
                </span>
              )}
              {isSubscribed && (
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={openCustomerPortal}
                  disabled={isLoading || isProcessing}
                >
                  Downgrade
                </Button>
              )}
            </CardFooter>
          </Card>
          
          {/* Premium Plan */}
          <Card className={`border-2 ${isSubscribed ? 'border-accent' : 'border-border'}`}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-2xl font-serif">Premium</CardTitle>
                  <CardDescription>Enhanced reading experience</CardDescription>
                </div>
                {isSubscribed && (
                  <div className="bg-accent px-3 py-1 rounded-full text-white text-xs">
                    Current Plan
                  </div>
                )}
              </div>
              <div className="mt-4">
                <span className="text-4xl font-bold">$9.99</span>
                <span className="text-muted-foreground">/month</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">Everything in Free, plus:</p>
              <ul className="space-y-2">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-2" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              {isSubscribed ? (
                <Button 
                  variant="outline"
                  className="w-full"
                  onClick={openCustomerPortal}
                  disabled={isLoading || isProcessing}
                >
                  {isProcessing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                  Manage Subscription
                </Button>
              ) : (
                <Button 
                  className="w-full bg-accent hover:bg-accent/90"
                  onClick={handleSubscribe}
                  disabled={isLoading || isProcessing}
                >
                  {isProcessing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                  Subscribe Now
                </Button>
              )}
            </CardFooter>
          </Card>
        </div>
        
        <div className="mt-16 text-center max-w-2xl mx-auto">
          <h2 className="text-2xl font-serif mb-4">Frequently Asked Questions</h2>
          <div className="space-y-6 text-left">
            <div>
              <h3 className="font-medium mb-2">How is the Premium plan billed?</h3>
              <p className="text-muted-foreground">The Premium plan is billed monthly. You can cancel at any time.</p>
            </div>
            <div>
              <h3 className="font-medium mb-2">Can I cancel my subscription?</h3>
              <p className="text-muted-foreground">Yes, you can cancel your subscription at any time. Your Premium benefits will remain active until the end of your billing period.</p>
            </div>
            <div>
              <h3 className="font-medium mb-2">Is there a refund policy?</h3>
              <p className="text-muted-foreground">We offer a 7-day money-back guarantee. If you're not satisfied with your Premium subscription, contact us within 7 days of purchase for a full refund.</p>
            </div>
          </div>
        </div>
      </div>
      
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
      <Footer />
    </>
  );
};

export default Pricing;
