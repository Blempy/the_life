import { AppLayout } from "./layouts/AppLayout";
import { ModuleCard } from "./components/ModuleCard";
import { ModuleNav } from "./components/ModuleNav";
import { modules } from "./modules";

function App() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <ModuleNav modules={modules} />
        <div className="grid gap-6 lg:grid-cols-2">
          {modules.map(({ key, title, description, Component }) => {
            const spanClass =
              key === "planning" || key === "pro-dev" ? "lg:col-span-2" : "";
            return (
              <div
                key={key}
                id={key}
                className={`scroll-mt-28 ${spanClass}`}
              >
              <ModuleCard title={title} description={description}>
                <Component />
              </ModuleCard>
            </div>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}

export default App;
