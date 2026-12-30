import {
    LayoutDashboard,
    Package,
    PackagePlus,
    ShieldCheck,
    UserCheck,
    History,
    Sparkles,
    UsersRound,
} from "lucide-react";

export const navigation = [
    {
        label: "Overview",
        path: "/",
        icon: LayoutDashboard,
    },
    {
        label: "Releases",
        path: "/releases",
        icon: Package,
    },
    {
        label: "Create Release",
        path: "/releases/create",
        icon: PackagePlus,
    },
    {
        label: "QA Review",
        path: "/qa-review",
        icon: ShieldCheck,
    },
    {
        label: "Manager Review",
        path: "/manager-review",
        icon: UserCheck,
    },
    {
        label: "Audit History",
        path: "/audit-history",
        icon: History,
    },
    {
        label: "AI Review",
        path: "/ai-review",
        icon: Sparkles,
    },
    {
        label: "Role Management",
        path: "/roles",
        icon: UsersRound,
    },
];