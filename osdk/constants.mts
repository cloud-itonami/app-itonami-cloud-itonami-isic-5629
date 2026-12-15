export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5629" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-562-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.institutionalfoodserviceops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5629" as const;
export const ONTOLOGY_DISPLAY_NAME = "Institutional Food Service Operations" as const;
export const ONTOLOGY_SUMMARY = "Governor-mediated ontology for ISIC Rev.4 class 5629 institutional and contract food-service coordination, covering facility contracts, service operations, supply orders, food-safety concerns, and gov" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/institutional-food-service-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ServiceFacility": "entityId",
  "ServiceOperation": "entityId",
  "SupplyOrder": "entityId",
  "FoodSafetyConcern": "entityId",
  "GovernorDecision": "entityId",
  "ServiceContract": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-service-facility": {
    "objectType": "ServiceFacility",
    "primaryKey": "entityId"
  },
  "propose-service-operation": {
    "objectType": "ServiceOperation",
    "primaryKey": "entityId"
  },
  "coordinate-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "flag-food-safety-concern": {
    "objectType": "FoodSafetyConcern",
    "primaryKey": "entityId"
  },
  "render-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "verify-service-contract": {
    "objectType": "ServiceContract",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
