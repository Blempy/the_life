import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";
import { ModuleNav } from "./components/ModuleNav";
import { AppLayout } from "./layouts/AppLayout";
import { modules } from "./modules";
import { ProDevPage } from "./modules/Pro/ProDevPage";

const root = document.getElementById("pro-dev-root");

if (root) {
  createRoot(root).render(
    <StrictMode>
      <AppLayout>
        <div className="space-y-6">
          <ModuleNav modules={modules} />
          <ProDevPage />
        </div>
      </AppLayout>
    </StrictMode>
  );
}
