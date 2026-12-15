export const REPO_FULL_NAME = "cloud-itonami/app-itonami-studio" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-studio-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kamistudiohub" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiStudio" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kami Studio Hub Ontology" as const;
export const ONTOLOGY_SUMMARY = "Models the static link-out landing page that catalogs the separate kami-app 3D editors, their build pipeline, and the committed HTML output." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kami-studio-hub-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KamiAppCard": "entityId",
  "StudioPageSource": "entityId",
  "GeneratedHtmlOutput": "entityId",
  "BuildForm": "entityId",
  "DependencyPin": "entityId",
  "StalenessTest": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "add-app-card": {
    "objectType": "KamiAppCard",
    "primaryKey": "entityId"
  },
  "mark-card-inactive": {
    "objectType": "KamiAppCard",
    "primaryKey": "entityId"
  },
  "flag-output-stale": {
    "objectType": "GeneratedHtmlOutput",
    "primaryKey": "entityId"
  },
  "run-staleness-test": {
    "objectType": "StalenessTest",
    "primaryKey": "entityId"
  },
  "pin-dependency-sha": {
    "objectType": "DependencyPin",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
