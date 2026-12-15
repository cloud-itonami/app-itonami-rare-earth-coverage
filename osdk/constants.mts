export const REPO_FULL_NAME = "cloud-itonami/app-itonami-rare-earth-coverage" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-rare-earth-coverage-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.rareearthcoverage" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiRareEarthCoverage" as const;
export const ONTOLOGY_DISPLAY_NAME = "Rare Earth Coverage Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for observing rare-earth and critical-metal value chains through actor manifests, DID resolution, and gate-based coverage assessment." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/rare-earth-coverage-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ActorManifest": "entityId",
  "DidResolutionRecord": "entityId",
  "MurakumoGate": "entityId",
  "PdsCollection": "entityId",
  "SupersessionRecord": "entityId",
  "CoveragePipeline": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-did-resolution": {
    "objectType": "DidResolutionRecord",
    "primaryKey": "entityId"
  },
  "evaluate-murakumo-gate": {
    "objectType": "MurakumoGate",
    "primaryKey": "entityId"
  },
  "check-pds-collection": {
    "objectType": "PdsCollection",
    "primaryKey": "entityId"
  },
  "search-supersession": {
    "objectType": "SupersessionRecord",
    "primaryKey": "entityId"
  },
  "validate-coverage-pipeline": {
    "objectType": "CoveragePipeline",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
