export const REPO_FULL_NAME = "cloud-itonami/app-itonami-studio" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-studio-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kamistudiohub" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiStudio" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kami Studio Hub Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Kami Studio static hub page, tracking app cards, build forms, dependency pins, generated HTML output, and staleness tests that ensure the committed public/index.html stays in" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kamiStudioHubToRepositoryAnchor",
    "fromObject": "KamiAppCard",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kamiStudioHubToCanonicalParent",
    "fromObject": "KamiAppCard",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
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
  "BuildForm": "entityId",
  "GeneratedHtmlOutput": "entityId",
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
  "pin-dependency-sha": {
    "objectType": "DependencyPin",
    "primaryKey": "entityId"
  },
  "flag-output-stale": {
    "objectType": "GeneratedHtmlOutput",
    "primaryKey": "entityId"
  },
  "run-staleness-test": {
    "objectType": "StalenessTest",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
