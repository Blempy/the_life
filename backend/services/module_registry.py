"""Lightweight registry to enable/disable modules."""
from dataclasses import dataclass
from typing import Dict


@dataclass(slots=True)
class Module:
    key: str
    label: str
    enabled: bool = True
    description: str = ""


MODULES: Dict[str, Module] = {
    "dashboard": Module(key="dashboard", label="Cockpit principal"),
    "planning": Module(key="planning", label="Planning global"),
    "sport": Module(key="sport", label="Sport & santé"),
    "nutrition": Module(key="nutrition", label="Nutrition"),
    "finance": Module(key="finance", label="Finances"),
    "pro-indep": Module(key="pro-indep", label="Pro Indépendant"),
    "pro-gr": Module(key="pro-gr", label="Pro GR"),
}


def list_enabled_modules():
    return [module for module in MODULES.values() if module.enabled]
