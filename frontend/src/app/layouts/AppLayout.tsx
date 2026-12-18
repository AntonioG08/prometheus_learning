// Frame for the private pages (POC mockup): navy sidebar on the left,
// top bar and the page on the right.
import { Outlet } from "react-router";

import Sidebar from "@/app/layouts/components/Sidebar";
import TopBar from "@/app/layouts/components/TopBar";

export default function AppLayout() {
  return (
    <div className="flex min-h-screen bg-[#f6f7fe]">
      <Sidebar />
      <div className="min-w-0 flex-1 px-6 py-4 xl:px-8">
        <TopBar />
        <main className="mt-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
