import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Security, LoginCallback } from "@okta/okta-react";
import oktaAuth from "./config/oktaConfig";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

function App() {

  const restoreOriginalUri = async (_oktaAuth, originalUri) => {
    window.location.replace(originalUri || "/dashboard");
  };

  return (
    <Router>
      <Security oktaAuth={oktaAuth} restoreOriginalUri={restoreOriginalUri}>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login/callback" element={<LoginCallback />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </Security>
    </Router>
  );
}

export default App;