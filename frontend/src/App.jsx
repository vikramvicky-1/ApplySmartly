import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import JobInput from "./pages/JobInput";
import ResumeBuilder from "./pages/ResumeBuilder";
import { Toaster } from "react-hot-toast";
import useAuthStore from "./store/auth.store";
import useResumeStore from "./store/useResumeStore";
import { useEffect } from "react";
import { Loader } from "lucide-react";

import Onboarding from "./pages/Onboarding";

function App() {
  const { isLoggedIn, isCheckingAuth, checkAuth } = useAuthStore();
  const { resumeId } = useResumeStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    if (isLoggedIn && !resumeId) {
      useResumeStore.getState().fetchLatestResume();
    }
  }, [isLoggedIn, resumeId]);

  if (isCheckingAuth) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <>
      <Router>
        <Routes>
          <Route 
            path="/" 
            element={!isLoggedIn ? <Landing /> : <Navigate to="/dashboard" />} 
          />
          <Route 
            path="/dashboard" 
            element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/login" 
            element={!isLoggedIn ? <Login /> : <Navigate to="/dashboard" />} 
          />
          <Route 
            path="/signup" 
            element={!isLoggedIn ? <Signup /> : <Navigate to="/dashboard" />} 
          />
          <Route 
            path="/job-input" 
            element={isLoggedIn ? <JobInput /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/upload-resume" 
            element={isLoggedIn ? <Onboarding /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/resume-builder" 
            element={isLoggedIn ? <ResumeBuilder /> : <Navigate to="/login" />} 
          />
        </Routes>
      </Router>
      <Toaster position="top-center" reverseOrder={false} />
    </>
  );
}

export default App;

