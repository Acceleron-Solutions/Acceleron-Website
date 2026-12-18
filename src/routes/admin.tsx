import { useState } from "react";
import { createFileRoute, Outlet, Link, redirect, useRouter } from "@tanstack/react-router";
import { getAdminSessionFn, logoutFn } from "../actions/auth";
import {
  LayoutDashboard,
  Users,
  FileText,
  Briefcase,
  FileSignature,
  LogOut,
  Menu,
  X,
} from "lucide-react";

export const Route = createFileRoute("/admin")({
  beforeLoad: async ({ location }) => {
    const session = await getAdminSessionFn();
    if (!session.user) {
      throw redirect({
        to: "/login",
        search: {
          redirect: location.href,
        },
      });
    }
    return { session };
  },
  component: AdminLayout,
});

function AdminLayout() {
  const router = useRouter();
  const { session } = Route.useRouteContext();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logoutFn();
    router.navigate({ to: "/login" });
  };

  const navContent = (
    <>
      <div className="p-5 sm:p-6 border-b border-gray-200 flex items-center justify-between">
        <Link
          to="/"
          onClick={() => setSidebarOpen(false)}
          className="text-xl font-bold text-blue-600"
        >
          Acceleron Admin
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-1.5 rounded-md text-gray-500 hover:bg-gray-100"
          aria-label="Close navigation drawer"
        >
          <X size={20} />
        </button>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 mt-4 px-2">
          Overview
        </div>
        <Link
          to="/admin"
          onClick={() => setSidebarOpen(false)}
          className="flex items-center gap-3 px-3 py-2 text-gray-700 rounded-md hover:bg-gray-100 [&.active]:bg-blue-50 [&.active]:text-blue-700"
        >
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </Link>

        {session.user.role === "SUPER_ADMIN" && (
          <>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 mt-6 px-2">
              Leads &amp; Marketing
            </div>
            <Link
              to="/admin/leads"
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 px-3 py-2 text-gray-700 rounded-md hover:bg-gray-100 [&.active]:bg-blue-50 [&.active]:text-blue-700"
            >
              <Users size={20} />
              <span>Leads &amp; Downloads</span>
            </Link>
          </>
        )}

        {(session.user.role === "SUPER_ADMIN" || session.user.role === "HR") && (
          <>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 mt-6 px-2">
              HR Recruitment
            </div>
            <Link
              to="/admin/jobs"
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 px-3 py-2 text-gray-700 rounded-md hover:bg-gray-100 [&.active]:bg-blue-50 [&.active]:text-blue-700"
            >
              <Briefcase size={20} />
              <span>Jobs</span>
            </Link>
            <Link
              to="/admin/cv-submissions"
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 px-3 py-2 text-gray-700 rounded-md hover:bg-gray-100 [&.active]:bg-blue-50 [&.active]:text-blue-700"
            >
              <FileSignature size={20} />
              <span>CV Submissions</span>
            </Link>
          </>
        )}

        {(session.user.role === "SUPER_ADMIN" || session.user.role === "EDITOR") && (
          <>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 mt-6 px-2">
              Content (CMS)
            </div>
            <Link
              to="/admin/content"
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 px-3 py-2 text-gray-700 rounded-md hover:bg-gray-100 [&.active]:bg-blue-50 [&.active]:text-blue-700"
            >
              <FileText size={20} />
              <span>Articles</span>
            </Link>
          </>
        )}
      </nav>

      <div className="p-4 border-t border-gray-200">
        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2 w-full text-left text-red-600 rounded-md hover:bg-red-50 cursor-pointer"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </>
  );

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 bg-white border-r border-gray-200 shadow-sm flex-col">
        {navContent}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Admin navigation"
        >
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-64 max-w-[80vw] bg-white border-r border-gray-200 shadow-xl flex flex-col h-full">
            {navContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <header className="bg-white border-b border-gray-200 h-14 sm:h-16 flex items-center gap-3 px-4 sm:px-6 shadow-sm shrink-0">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-1.5 -ml-1 rounded-md text-gray-700 hover:bg-gray-100"
            aria-label="Open navigation drawer"
          >
            <Menu size={20} />
          </button>
          <h1 className="text-base sm:text-lg font-semibold text-gray-800">
            Dashboard
          </h1>
        </header>
        <div className="flex-1 overflow-auto p-4 sm:p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
