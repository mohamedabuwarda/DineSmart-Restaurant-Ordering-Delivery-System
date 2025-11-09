import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Index from "./pages/Index";
import Menu from "./pages/MenuUpdated";
import Auth from "./pages/Auth";
import AdminDashboard from "./pages/AdminDashboard";
import AdminMenu from "./pages/AdminMenu";
import AdminMenuProtected from "./pages/AdminMenuProtected";
import AdminStaff from "./pages/AdminStaff";
import AdminTeam from "./pages/AdminTeam";
import AdminOrders from "./pages/AdminOrders";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Team from "./pages/Team";
import NotFound from "./pages/NotFound";
import Dashboard from "./pages/Dashboard";
import Checkout from "./pages/Checkout";
import Restaurants from "./pages/Restaurants";
import Favorites from "./pages/Favorites";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ProtectedRoute noAdminAccess><Index /></ProtectedRoute>} />
          <Route path="/menu" element={<ProtectedRoute noAdminAccess><Menu /></ProtectedRoute>} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/dashboard" element={<ProtectedRoute noAdminAccess><Dashboard /></ProtectedRoute>} />
          <Route path="/checkout" element={<ProtectedRoute noAdminAccess><Checkout /></ProtectedRoute>} />
          <Route path="/restaurants" element={<ProtectedRoute noAdminAccess><Restaurants /></ProtectedRoute>} />
          <Route path="/favorites" element={<ProtectedRoute noAdminAccess><Favorites /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/menu" element={<ProtectedRoute adminOnly><AdminMenuProtected /></ProtectedRoute>} />
          <Route path="/admin/staff" element={<ProtectedRoute adminOnly><AdminStaff /></ProtectedRoute>} />
          <Route path="/admin/team" element={<ProtectedRoute adminOnly><AdminTeam /></ProtectedRoute>} />
          <Route path="/admin/orders" element={<ProtectedRoute adminOnly><AdminOrders /></ProtectedRoute>} />
          <Route path="/contact" element={<ProtectedRoute noAdminAccess><Contact /></ProtectedRoute>} />
          <Route path="/about" element={<ProtectedRoute noAdminAccess><About /></ProtectedRoute>} />
          <Route path="/team" element={<ProtectedRoute noAdminAccess><Team /></ProtectedRoute>} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
