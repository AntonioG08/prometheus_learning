// Root component: turns on routing for the whole app.
import { BrowserRouter } from "react-router";

import AppRoutes from "@/app/routes";

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
