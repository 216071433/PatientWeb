import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Team from "./pages/Team";
import NotFound from "./pages/NotFound";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Dashboard from "./pages/Dashboard";
import EditAppointment from "./pages/EditAppointment";
import History from "./pages/History";
import { AiAnalysisProvider } from "./context/AIAnalysisProvider";
import AiDiagnosis from "./pages/AiDiagnosis";
import BookAppointment from "./pages/BookAppointment";
import AIAssistant from "./components/ui/ai-assistant";
import ForgotPassword from "./pages/forgot-password";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AiAnalysisProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/team" element={<Team />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/ai-diagnosis" element={<AiDiagnosis />} />
            <Route path="/book-appointment" element={<BookAppointment />} />
            <Route path="/history" element={<History />} />
            <Route path="/edit-appointment/:id" element={<EditAppointment />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <AIAssistant />
        </BrowserRouter>
      </TooltipProvider>
    </AiAnalysisProvider>
  </QueryClientProvider>
);

export default App;
