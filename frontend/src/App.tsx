import { BrowserRouter, Route, Routes } from "react-router";
import DashboardLayout from "./components/layout/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import { navigation } from "./config/navigation";
import { WalletProvider } from "./context/WalletContext";
import { useEffect } from "react";
import { checkBlockchainConnection } from "./lib/blockchain";
import RoleManagement from "./pages/RoleManagement";
import CreateRelease from "./pages/CreateRelease";
import Releases from "./pages/Releases";
import QAReview from "./pages/QAReview";
import ManagerReview from "./pages/ManagerReview";
import AuditHistory from "./pages/AuditHistory";
import AIReview from "./pages/AIReview";

export default function App() {

  useEffect(() => {
    checkBlockchainConnection()
      .then((result) => {
        console.log("Blockchain connected:", result);
      })
      .catch(console.error);
  }, []);
  return (
    <WalletProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="/roles" element={<RoleManagement />} />
            <Route
              path="/releases/create"
              element={<CreateRelease />}
            />
            <Route path="/releases" element={<Releases />} />
            <Route path="/qa-review" element={<QAReview />} />
            <Route
              path="/manager-review"
              element={<ManagerReview />}
            />
            <Route
              path="/audit-history"
              element={<AuditHistory />}
            />
            <Route path="/ai-review" element={<AIReview />} />
            {navigation
              .filter((item) => item.path !== "/" && item.path !== "/roles" && item.path !== "/releases/create" &&
                item.path !== "/releases" && item.path !== "/qa-review" &&
                item.path !== "/manager-review" &&
                item.path !== "/audit-history")
              .map((item) => (
                <Route
                  key={item.path}
                  path={item.path}
                  element={
                    <section>
                      <h1 className="text-3xl font-bold">
                        {item.label}
                      </h1>
                      <p className="mt-2 text-muted">
                        Under development
                      </p>
                    </section>
                  }
                />
              ))}
          </Route>
        </Routes>
      </BrowserRouter>
    </WalletProvider>
  );
}