import { useState, useEffect } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import AuthLogin from "./components/AuthLogin";
import MainDashboard from "./components/MainDashboard";

function Router() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<{
    name: string;
    email: string;
    rank: string;
  } | null>(null);

  // Check for existing session on app load
  useEffect(() => {
    const savedAuth = localStorage.getItem("aegis_auth");
    const savedUser = localStorage.getItem("aegis_user");
    
    if (savedAuth === "true" && savedUser) {
      setIsAuthenticated(true);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (email: string, password: string) => {
    // todo: remove mock functionality - Simulate authentication
    console.log("Authenticating user:", { email });
    
    // Mock user data based on email
    const mockUser = {
      name: email.includes("chen") ? "Commander Sarah Chen" : "Operator Ritish Ghosh",
      email: email,
      rank: email.includes("chen") ? "LT COL" : "CPT"
    };

    setUser(mockUser);
    setIsAuthenticated(true);
    
    // Save to localStorage for persistence
    localStorage.setItem("aegis_auth", "true");
    localStorage.setItem("aegis_user", JSON.stringify(mockUser));
    
    console.log("User authenticated:", mockUser);
  };

  const handleGoogleLogin = () => {
    // todo: remove mock functionality - Simulate Google OAuth
    console.log("Google OAuth login");
    
    const mockUser = {
      name: "Commander Sarah Chen",
      email: "s.chen@defense.mil",
      rank: "LT COL"
    };

    setUser(mockUser);
    setIsAuthenticated(true);
    
    localStorage.setItem("aegis_auth", "true");
    localStorage.setItem("aegis_user", JSON.stringify(mockUser));
    
    console.log("Google OAuth successful:", mockUser);
  };

  const handleLogout = () => {
    console.log("User logging out");
    
    setIsAuthenticated(false);
    setUser(null);
    
    localStorage.removeItem("aegis_auth");
    localStorage.removeItem("aegis_user");
    
    console.log("User logged out successfully");
  };

  return (
    <Switch>
      {/* Protected Routes */}
      {isAuthenticated && user ? (
        <Route path="/*">
          <MainDashboard 
            user={user}
            onLogout={handleLogout}
          />
        </Route>
      ) : (
        <>
          {/* Authentication Route */}
          <Route path="/*">
            <AuthLogin 
              onLogin={handleLogin}
              onGoogleLogin={handleGoogleLogin}
            />
          </Route>
        </>
      )}
    </Switch>
  );
}

function App() {
  // Set dark mode by default for tactical interface
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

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