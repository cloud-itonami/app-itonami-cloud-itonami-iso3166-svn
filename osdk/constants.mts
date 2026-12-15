export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-svn" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sloveniamarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Svn" as const;
export const ONTOLOGY_DISPLAY_NAME = "Slovenia Public-Sector Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent public-sector market-entry and procurement-compliance service governing already-incorporated operators entering public contracts in the Republic of Slovenia (ISO 3166: SVN)" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/slovenia-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Ponudnik": "entityId",
  "JavnaNarocba": "entityId",
  "ZakonObligation": "entityId",
  "FdiObvestilo": "entityId",
  "RevizijaPostopek": "entityId",
  "AuditZapis": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-ponudnik-ejn": {
    "objectType": "Ponudnik",
    "primaryKey": "entityId"
  },
  "publish-javna-narocba": {
    "objectType": "JavnaNarocba",
    "primaryKey": "entityId"
  },
  "file-fdi-obvestilo": {
    "objectType": "FdiObvestilo",
    "primaryKey": "entityId"
  },
  "open-revizija-postopek": {
    "objectType": "RevizijaPostopek",
    "primaryKey": "entityId"
  },
  "append-audit-zapis": {
    "objectType": "AuditZapis",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
