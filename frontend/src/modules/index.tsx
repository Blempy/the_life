import type { ComponentType } from "react";

import { DashboardPanel } from "./Dashboard/DashboardPanel";
import { PlanningPanel } from "./Planning/PlanningPanel";
import { SportPanel } from "./Sport/SportPanel";
import { NutritionPanel } from "./Nutrition/NutritionPanel";
import { FinancePanel } from "./Finance/FinancePanel";
import { ProBasePanel } from "./Pro/ProBasePanel";
import { ProIndepPanel } from "./Pro/ProIndependant/ProIndepPanel";
import { ProGrPanel } from "./Pro/ProGR/ProGrPanel";

export interface ModuleDefinition {
  key: string;
  title: string;
  description: string;
  Component: ComponentType;
}

export const modules: ModuleDefinition[] = [
  {
    key: "dashboard",
    title: "Dashboard",
    description: "Vue synthétique de ton cockpit personnel",
    Component: DashboardPanel,
  },
  {
    key: "planning",
    title: "Planning",
    description: "Vue hebdo pour orchestrer pro / perso / sport",
    Component: PlanningPanel,
  },
  {
    key: "sport",
    title: "Sport & Santé",
    description: "Suivi des performances, poids, cardio",
    Component: SportPanel,
  },
  {
    key: "nutrition",
    title: "Nutrition",
    description: "Macros et hydratation intelligentes",
    Component: NutritionPanel,
  },
  {
    key: "finance",
    title: "Finances",
    description: "Cashflow, patrimoine, import bancaire",
    Component: FinancePanel,
  },
  {
    key: "pro",
    title: "Pro Général",
    description: "Objectifs, focus hebdo et opérations",
    Component: ProBasePanel,
  },
  {
    key: "pro-indep",
    title: "Pro Indépendant",
    description: "Pipeline clients, devis et factures",
    Component: ProIndepPanel,
  },
  {
    key: "pro-gr",
    title: "Pro GR",
    description: "Coordination et réseau",
    Component: ProGrPanel,
  },
];
