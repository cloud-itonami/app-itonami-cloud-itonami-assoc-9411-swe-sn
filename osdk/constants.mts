export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-9411-swe-sn" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-94-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.swesnindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc9411SweSn" as const;
export const ONTOLOGY_DISPLAY_NAME = "Svenskt Näringsliv Industry Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking ISIC 9411 industry self-regulatory rules, membership obligations, and compliance facts published by Svenskt Näringsliv (Confederation of Swedish Enterprise)." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/swe-sn-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegulatoryRule": "ruleId",
  "MemberEnterprise": "enterpriseId",
  "ComplianceFact": "factId",
  "IndustrySector": "sectorId",
  "AuditLedgerEntry": "ledgerEntryId",
  "GovernancePolicy": "policyId"
} as const;
export const ACTION_BINDINGS = {
  "register-member-enterprise": {
    "objectType": "MemberEnterprise",
    "primaryKey": "enterpriseId"
  },
  "record-compliance-fact": {
    "objectType": "ComplianceFact",
    "primaryKey": "factId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "publish-regulatory-rule": {
    "objectType": "RegulatoryRule",
    "primaryKey": "ruleId"
  },
  "adopt-governance-policy": {
    "objectType": "GovernancePolicy",
    "primaryKey": "policyId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
