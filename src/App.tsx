import React, { useState } from "react";
import { useAuth, AuthProvider } from "./context/AuthContext";
import Sidebar from "./components/Layout/Sidebar";
import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import SampleCollection from "./pages/SampleCollection";
import Reports from "./pages/Reports";
import StaffManagement from "./pages/StaffManagement";
import Analytics from "./pages/Analytics";
import PatientVerification from "./pages/PatientVerification";
import { BrowserRouter, useLocation } from "react-router-dom";
import { OrdersProvider } from "./context/OrdersContext";
import LoginForm from "./components/Login/LoginForm";

const AppContent: React.FC = () => {
  const { user, isLoading } = useAuth();
  const [currentPage, setCurrentPage] = useState("dashboard");
  const location = useLocation();

  if (location.pathname === "/PatientVerification") {
    return <PatientVerification />;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) {
    return <LoginForm />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard />;
      case "orders":
        return <Orders />;
      case "collection":
        return <SampleCollection />;
      case "reports":
        return <Reports />;
      case "staff":
        return <StaffManagement />;
      case "analytics":
        return <Analytics />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
      <div className="flex-1 ml-64">
        <main className="p-8">{renderPage()}</main>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <OrdersProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </OrdersProvider>
    </AuthProvider>
  );
};

export default App;