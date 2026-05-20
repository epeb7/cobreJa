import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { DashboardPage } from "./features/dashboard";
import { ClientsPage } from "./features/clients";
import { AgreementsPage } from "./features/agreements";
import { ServicesPage } from "./features/services";
import { FinancialPage } from "./features/financial";
import { LoginPage } from "./features/auth";

function Router() {
  return (
    <Switch>
      <Route path={"/login"} component={LoginPage} />
      <Route path={"/"} component={LoginPage} />
      <Route path={"/dashboard"} component={DashboardPage} />
      <Route path={"/clients"} component={ClientsPage} />
      <Route path={"/services"} component={ServicesPage} />
      <Route path={"/agreements"} component={AgreementsPage} />
      <Route path={"/financial"} component={FinancialPage} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
        switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
