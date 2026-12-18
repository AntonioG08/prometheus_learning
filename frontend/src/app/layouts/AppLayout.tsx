// Frame for the private pages (POC mockup): navy sidebar on the left,
// top bar and the page on the right. The whole frame scales to fit the screen
// (see useFitToScreen).
import type { CSSProperties } from "react";
import { Outlet } from "react-router";

import Sidebar from "@/app/layouts/components/Sidebar";
import TopBar from "@/app/layouts/components/TopBar";
import { useFitToScreen } from "@/shared/hooks/useFitToScreen";

export default function AppLayout() {
  const scale = useFitToScreen();
  // `zoom` also shrinks viewport units (vh), so the full-height pieces divide by
  // the scale to keep filling the real window.
  const style = { zoom: scale, "--fit-scale": scale } as CSSProperties;

  return (
    <div style={style} className="flex min-h-[calc(100vh/var(--fit-scale))] bg-[#f6f7fe]">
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
