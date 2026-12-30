import Sidebar from "./Sidebar";
import Header from "./Header";
import { Outlet } from "react-router";

export default function DashboardLayout() {
    return (
        <div className="min-h-screen bg-background">
            <Sidebar />

            <div className="min-h-screen lg:ml-64">
                <Header />

                <main className="p-6 lg:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}