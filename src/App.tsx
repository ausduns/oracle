import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuthContext";
import Navbar from "@/components/layout/Navbar";
import Index from "@/pages/Index";
import MyReadings from "@/pages/MyReadings";
import HexagramsLibrary from "@/pages/HexagramsLibrary";
import ChineseZodiac from "@/pages/ChineseZodiac";
import HowToUse from "@/pages/HowToUse";
import AboutIching from "@/pages/AboutIching";
import Pricing from "@/pages/Pricing";
import NotFound from "@/pages/NotFound";
import Landing from "@/pages/Landing";
import AuthCallback from "@/pages/AuthCallback";
import Community from "@/pages/Community";
import ForumDashboard from "@/pages/ForumDashboard";
import PaymentSuccess from "@/pages/PaymentSuccess";
import PaymentCancelled from "@/pages/PaymentCancelled";
import Footer from "@/components/layout/Footer";
import DashboardSidebar from "@/components/layout/DashboardSidebar";
import SavedQuestions from "@/pages/SavedQuestions";
import Books from "@/pages/Books";
import Links from "@/pages/Links";

const queryClient = new QueryClient();

const AppContent = () => {
  const location = useLocation();
  
  // List of dashboard routes where footer should not be displayed
  // and sidebar should be displayed
  const dashboardRoutes = [
    '/my-readings',
    '/saved-questions',
    '/forum',
    '/books',
    '/links',
    '/settings'
  ];
  
  // Check if current path is a dashboard route
  const isDashboardRoute = dashboardRoutes.some(route => 
    location.pathname.startsWith(route)
  );

  // If it's a dashboard route, use the dashboard layout with sidebar
  if (isDashboardRoute) {
    return (
      <DashboardSidebar>
        <Routes>
          <Route path="/my-readings" element={<MyReadings />} />
          <Route path="/forum" element={<ForumDashboard />} />
          <Route path="/saved-questions" element={<SavedQuestions />} />
          <Route path="/books" element={<Books />} />
          <Route path="/links" element={<Links />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </DashboardSidebar>
    );
  }

  // Otherwise use the standard layout with navbar and optional footer
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/consult" element={<Index />} />
          <Route path="/hexagrams" element={<HexagramsLibrary />} />
          <Route path="/zodiac" element={<ChineseZodiac />} />
          <Route path="/how-to-use" element={<HowToUse />} />
          <Route path="/about" element={<AboutIching />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/community" element={<Community />} />
          <Route path="/auth-callback" element={<AuthCallback />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="/payment-cancelled" element={<PaymentCancelled />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!isDashboardRoute && <Footer />}
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
