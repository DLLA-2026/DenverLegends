import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navigation from "@/components/layout/navigation";
import Footer from "@/components/layout/footer";
import { useScrollToTop } from "@/hooks/use-scroll-to-top";
import Home from "@/pages/home";
import Nominate from "@/pages/nominate";
import Vote from "@/pages/vote";
import Claim from "@/pages/claim";
import Winners from "@/pages/winners";
import Sponsors from "@/pages/sponsors";
import About from "@/pages/about";
import Showcase from "@/pages/showcase";
import WhyGoLocal from "@/pages/why-go-local";
import SponsorAnalytics from "@/pages/sponsor-analytics";
import FoundingPartner from "@/pages/founding-partner";
import Kit from "@/pages/kit";
import NotFound from "@/pages/not-found";

function Router() {
  useScrollToTop();
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/nominate" component={Nominate} />
          <Route path="/vote" component={Nominate} />
          <Route path="/claim" component={Claim} />
          <Route path="/winners" component={Winners} />
          <Route path="/sponsors" component={Sponsors} />
          <Route path="/partners" component={Sponsors} />
          <Route path="/sponsor-analytics" component={SponsorAnalytics} />
          <Route path="/partner-analytics" component={SponsorAnalytics} />
          <Route path="/about" component={About} />
          <Route path="/showcase" component={Showcase} />
          <Route path="/why-go-local" component={WhyGoLocal} />
          <Route path="/founding-partner" component={FoundingPartner} />
          <Route path="/kit" component={Kit} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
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
