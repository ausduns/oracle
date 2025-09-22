
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { XCircle } from 'lucide-react';

const PaymentCancelled = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto text-center">
        <div className="h-20 w-20 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-6">
          <XCircle className="h-12 w-12 text-red-600" />
        </div>
        
        <h1 className="text-4xl font-serif mb-6">Payment Cancelled</h1>
        
        <p className="text-xl text-muted-foreground mb-8">
          Your subscription process was cancelled. No charges have been made to your account.
        </p>
        
        <div className="space-y-6 mb-12">
          <div className="bg-secondary rounded-lg p-4">
            <h3 className="font-medium mb-2">Questions?</h3>
            <p className="text-muted-foreground">
              If you have any questions about our pricing or subscription plans, 
              please don't hesitate to contact our support team.
            </p>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            className="bg-accent hover:bg-accent/90 text-white"
            asChild
          >
            <Link to="/pricing">View Pricing</Link>
          </Button>
          
          <Button
            variant="outline"
            asChild
          >
            <Link to="/">Return to Home</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PaymentCancelled;
