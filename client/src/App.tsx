import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from '@/pages/home';
import NotFound from '@/pages/not-found';
import InvestorPropertySales from '@/pages/services/investor-property-sales';
import Exchange1031 from '@/pages/services/1031-exchange';
import BuyerServices from '@/pages/services/buyer-services';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services/investor-focused-property-sales" element={<InvestorPropertySales />} />
        <Route path="/services/1031-exchange-advisory" element={<Exchange1031 />} />
        <Route path="/services/buyer-services-for-investors" element={<BuyerServices />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}
