import { BrowserRouter } from "react-router";
import Sidebar from "./components/layout/Sidebar";

export default function App() {
  return (
    <BrowserRouter>
      <Sidebar />

      <main className="min-h-screen p-8 lg:ml-64">
        <h1 className="text-3xl font-bold">
          Overview
        </h1>

        <p className="mt-2 text-muted">
          Monitor your software release pipeline.
        </p>
      </main>
    </BrowserRouter>
  );
}