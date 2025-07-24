import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ScrollToTop from "@/components/scroll-to-top";
import Home from "@/pages/home";
import NotFound from "@/pages/not-found";
import InvestorPropertySales from "@/pages/services/investor-property-sales";
import Exchange1031 from "@/pages/services/1031-exchange";
import BuyerServices from "@/pages/services/buyer-services";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/services/investor-focused-property-sales" component={InvestorPropertySales} />
      <Route path="/services/1031-exchange-advisory" component={Exchange1031} />
      <Route path="/services/buyer-services-for-investors" component={BuyerServices} />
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
        <ScrollToTop />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
